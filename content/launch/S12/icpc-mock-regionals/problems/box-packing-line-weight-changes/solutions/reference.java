import java.io.*;
import java.util.*;

public class Main {
    static int[][] boxes, after;
    static int C;

    static void leaf(int i, int x) {
        for (int s = 0; s <= C; s++) {
            boolean fits = s > 0 && s + x <= C;
            boxes[i][s] = fits ? 0 : 1;
            after[i][s] = fits ? s + x : x;
        }
    }

    static void pull(int i) {
        for (int s = 0; s <= C; s++) {
            int mid = after[2 * i][s];
            boxes[i][s] = boxes[2 * i][s] + boxes[2 * i + 1][mid];
            after[i][s] = after[2 * i + 1][mid];
        }
    }

    static int[] runPacker(int cap, int[] w, int[][] queries) {
        C = cap;
        int n = w.length, size = 1;
        while (size < n) size *= 2;
        boxes = new int[2 * size][C + 1];
        after = new int[2 * size][C + 1];
        for (int i = 0; i < 2 * size; i++)
            for (int s = 0; s <= C; s++) after[i][s] = s;
        for (int i = 0; i < n; i++) leaf(size + i, w[i]);
        for (int i = size - 1; i > 0; i--) pull(i);
        int[] answer = new int[queries.length];
        int made = 0;
        int[] left = new int[64], right = new int[32];
        for (int[] query : queries) {
            int kind = query[0], a = query[1], b = query[2];
            if (kind == 1) {  // viz: query
                leaf(size + a - 1, b);
                for (int i = (size + a - 1) / 2; i > 0; i /= 2) pull(i);
                continue;
            }
            int nl = 0, nr = 0;
            for (int low = size + a - 1, high = size + (kind == 2 ? b : n); low < high; low /= 2, high /= 2) {
                if ((low & 1) == 1) left[nl++] = low++;
                if ((high & 1) == 1) right[nr++] = --high;
            }
            while (nr > 0) left[nl++] = right[--nr];
            int used = 0, s = 0, found = -1;
            for (int j = 0; j < nl; j++) {
                int node = left[j];
                if (kind == 3 && used + boxes[node][s] >= b) {
                    while (node < size) {
                        node *= 2;
                        if (used + boxes[node][s] < b) {
                            used += boxes[node][s];
                            s = after[node][s];
                            node++;
                        }
                    }
                    found = node - size + 1;
                    break;
                }
                used += boxes[node][s];
                s = after[node][s];
            }
            answer[made++] = kind == 2 ? used : found;
        }
        return java.util.Arrays.copyOf(answer, made);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt(), cap = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[][] queries = new int[q][3];
        for (int i = 0; i < q; i++)
            for (int j = 0; j < 3; j++) queries[i][j] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : runPacker(cap, w, queries)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
