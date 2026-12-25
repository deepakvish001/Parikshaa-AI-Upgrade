import java.io.*;
import java.util.*;

public class Main {
    static int[] head, nxt, to;
    static int arcs = 0;

    static void arc(int x, int y) {
        to[arcs] = y;
        nxt[arcs] = head[x];
        head[x] = arcs++;
    }

    static void imply(int x, int y) {
        arc(x, y);
        arc(y ^ 1, x ^ 1);
    }
    // hides[i] = {r1, p1, r2, p2}. Return a string of 'A' and 'B', or "" if it cannot be done.
    static String placeSnakes(int n, int[][] hides) {
        head = new int[10 * n];
        nxt = new int[24 * n];
        to = new int[24 * n];
        Arrays.fill(head, -1);
        int[] last = new int[200002], link = new int[4 * n];
        Arrays.fill(last, -1);
        for (int i = 0; i < n; i++) {
            for (int c = 0; c < 2; c++) {
                for (int s = 0; s < 2; s++) {
                    int key = s * 100001 + hides[i][2 * c + s], slot = 4 * i + 2 * c + s;
                    link[slot] = last[key];
                    last[key] = slot;  // viz: add
                }
            }
        }
        int size = 2 * n;
        for (int key = 0; key < 200002; key++) {
            if (last[key] < 0 || link[last[key]] < 0) continue;
            int used = -1;
            for (int slot = last[key]; slot >= 0; slot = link[slot]) {
                int literal = slot / 2, now = size;
                size += 2;
                imply(literal, now);
                if (used >= 0) {
                    imply(used, now);
                    imply(used, literal ^ 1);
                }
                used = now;
            }
        }
        int[] index = new int[size], low = new int[size], comp = new int[size], edge = Arrays.copyOf(head, size);
        int[] stack = new int[size], work = new int[size];
        Arrays.fill(comp, -1);
        int timer = 0, comps = 0, top = 0, deep = 0;
        for (int root = 0; root < size; root++) {
            if (index[root] > 0) continue;
            index[root] = low[root] = ++timer;
            stack[top++] = root;
            work[deep++] = root;
            while (deep > 0) {
                int x = work[deep - 1];
                if (edge[x] >= 0) {
                    int y = to[edge[x]];
                    edge[x] = nxt[edge[x]];
                    if (index[y] == 0) {
                        index[y] = low[y] = ++timer;
                        stack[top++] = y;
                        work[deep++] = y;
                    } else if (comp[y] < 0) {
                        low[x] = Math.min(low[x], index[y]);
                    }
                    continue;
                }
                deep--;
                if (deep > 0) low[work[deep - 1]] = Math.min(low[work[deep - 1]], low[x]);
                if (low[x] == index[x]) {
                    while (true) {
                        int y = stack[--top];
                        comp[y] = comps;
                        if (y == x) break;
                    }
                    comps++;
                }
            }
        }
        StringBuilder answer = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (comp[2 * i] == comp[2 * i + 1]) return "";
            answer.append(comp[2 * i] < comp[2 * i + 1] ? 'A' : 'B');
        }
        return answer.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] hides = new int[n][4];
        for (int[] h : hides)
            for (int j = 0; j < 4; j++) h[j] = in.nextInt();
        String answer = placeSnakes(n, hides);
        System.out.println(answer.isEmpty() ? "NO" : "YES\n" + answer);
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
