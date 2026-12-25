import java.io.*;
import java.util.*;

public class Main {
    // name[i], a[i], b[i], c[i] describe command i + 1. Return the printed answers.
    static List<String> runStore(String[] name, int[] a, int[] b, int[] c) {
        int q = name.length;
        int[] first = new int[q + 1], nxt = new int[q + 1], fen = new int[q + 2];
        for (int i = q; i >= 1; i--) {
            int p = name[i - 1].equals("RESTORE") ? a[i - 1] : i - 1;
            nxt[i] = first[p];
            first[p] = i;
        }
        HashMap<Integer, int[]> store = new HashMap<>();
        int[][] old = new int[q + 1][];
        String[] answers = new String[q + 1];
        int[] stack = new int[2 * q + 2];
        int top = 1;
        while (top > 0) {
            int node = stack[--top];
            if (node < 0) {
                node = -node;
                int key = a[node - 1];
                add(fen, store.get(key)[1], -1);
                if (old[node] == null) store.remove(key);
                else {
                    store.put(key, old[node]);
                    add(fen, old[node][1], 1);
                }
                continue;
            }
            if (node > 0) {
                int key = a[node - 1];
                int[] hit = store.get(key);
                if (name[node - 1].equals("SET")) {
                    old[node] = hit;
                    if (hit != null) add(fen, hit[1], -1);
                    int until = Math.min(node + c[node - 1], q + 1);
                    store.put(key, new int[] {b[node - 1], until});
                    add(fen, until, 1);  // viz: set
                    stack[top++] = -node;
                } else if (name[node - 1].equals("GET")) {
                    answers[node] = hit != null && hit[1] > node ? Integer.toString(hit[0]) : "NONE";  // viz: get
                } else if (name[node - 1].equals("COUNT")) {
                    int gone = 0;
                    for (int at = node; at > 0; at &= at - 1) gone += fen[at];
                    answers[node] = Integer.toString(store.size() - gone);  // viz: count
                }
            }
            for (int child = first[node]; child != 0; child = nxt[child]) stack[top++] = child;
        }
        List<String> out = new ArrayList<>();
        for (String s : answers)
            if (s != null) out.add(s);
        return out;
    }

    static void add(int[] fen, int at, int d) {
        for (; at < fen.length; at += at & -at) fen[at] += d;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        String[] name = new String[q];
        int[] a = new int[q], b = new int[q], c = new int[q];
        for (int i = 0; i < q; i++) {
            name[i] = in.next();
            if (name[i].equals("SET")) {
                a[i] = in.nextInt();
                b[i] = in.nextInt();
                c[i] = in.nextInt();
            } else if (!name[i].equals("COUNT")) a[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (String s : runStore(name, a, b, c)) out.append(s).append('\n');
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
