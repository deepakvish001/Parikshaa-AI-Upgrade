import java.io.*;
import java.util.*;

public class Main {
    static int[] parent, size, bad, child, above, askU, askV;
    static long[] step;
    static char[] kind;
    static int top;
    static long year;
    static ArrayList<int[]>[] tree;
    static ArrayList<String> out;

    static int findRoot(int x) {
        year = 0;
        while (parent[x] != x) {
            year += step[x];
            x = parent[x];
        }
        return x;
    }

    static void add(int[] note) {
        int a = findRoot(note[0]);
        long yearU = year;
        int b = findRoot(note[1]);
        long yearV = year;
        if (a == b) {
            if (yearV - yearU != note[2]) {
                bad[a]++;
                child[top] = 0;
                above[top++] = a;
            }
            return;
        }
        long shift = yearU + note[2] - yearV;
        if (size[a] < size[b]) {
            int t = a;
            a = b;
            b = t;
            shift = -shift;
        }
        parent[b] = a;
        step[b] = shift;  // viz: join
        size[a] += size[b];
        bad[a] += bad[b];
        child[top] = b;
        above[top++] = a;
    }

    static void place(int node, int low, int high, int first, int last, int[] note) {
        if (first <= low && high <= last) {
            tree[node].add(note);
            return;
        }
        int mid = (low + high) / 2;
        if (first <= mid) place(2 * node, low, mid, first, last, note);
        if (last > mid) place(2 * node + 1, mid + 1, high, first, last, note);
    }

    static void walk(int node, int low, int high) {
        int mark = top;
        for (int[] note : tree[node]) add(note);
        if (low < high) {
            int mid = (low + high) / 2;
            walk(2 * node, low, mid);
            walk(2 * node + 1, mid + 1, high);
        } else if (kind[low] == '?') {
            int a = findRoot(askU[low]);
            long yearU = year;
            int b = findRoot(askV[low]);
            String text = a != b ? "unknown" : bad[a] > 0 ? "clash" : Long.toString(year - yearU);
            out.add(text);  // viz: ask
        }
        while (top > mark) {
            int c = child[--top];
            int root = above[top];
            if (c == 0) bad[root]--;
            else {
                parent[c] = c;
                step[c] = 0;
                size[root] -= size[c];
                bad[root] -= bad[c];
            }
        }
    }

    // lines[i] = {u, v, d} of line i; for "-", u is the note number j. Return the answers to the "?" lines.
    @SuppressWarnings("unchecked")
    static ArrayList<String> dateNotes(int n, char[] kinds, int[][] lines) {
        int q = kinds.length;
        kind = kinds;
        parent = new int[n + 1];
        size = new int[n + 1];
        bad = new int[n + 1];
        step = new long[n + 1];
        child = new int[q + n + 5];
        above = new int[q + n + 5];
        askU = new int[q];
        askV = new int[q];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
        }
        top = 0;
        out = new ArrayList<>();
        ArrayList<int[]> notes = new ArrayList<>();
        ArrayList<Integer> start = new ArrayList<>();
        int[] stop = new int[q];
        for (int i = 0; i < q; i++) {
            askU[i] = lines[i][0];
            askV[i] = lines[i][1];
            if (kinds[i] == '+') {
                stop[notes.size()] = q;
                notes.add(lines[i]);
                start.add(i);
            } else if (kinds[i] == '-') {
                stop[lines[i][0] - 1] = i;
            }
        }
        tree = new ArrayList[4 * q];
        for (int i = 0; i < 4 * q; i++) tree[i] = new ArrayList<>();
        for (int j = 0; j < notes.size(); j++) place(1, 0, q - 1, start.get(j), stop[j] - 1, notes.get(j));
        walk(1, 0, q - 1);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        char[] kinds = new char[q];
        int[][] lines = new int[q][3];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.next().charAt(0);
            lines[i][0] = in.nextInt();
            if (kinds[i] != '-') lines[i][1] = in.nextInt();
            if (kinds[i] == '+') lines[i][2] = in.nextInt();
        }
        StringBuilder text = new StringBuilder();
        for (String s : dateNotes(n, kinds, lines)) text.append(s).append('\n');
        System.out.print(text);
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
