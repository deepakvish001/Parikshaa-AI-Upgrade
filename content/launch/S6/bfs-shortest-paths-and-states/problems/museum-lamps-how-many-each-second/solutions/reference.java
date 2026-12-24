import java.io.*;
import java.util.*;

public class Main {
    // passage i joins a[i] and b[i]. Return the counts; put the dark rooms in the last place of the array.
    static int[] lampsPerSecond(int n, int[] a, int[] b, int[] chosen) {
        int m = a.length;
        int[] head = new int[n + 1], next = new int[2 * m], to = new int[2 * m];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            to[2 * i] = b[i]; next[2 * i] = head[a[i]]; head[a[i]] = 2 * i;
            to[2 * i + 1] = a[i]; next[2 * i + 1] = head[b[i]]; head[b[i]] = 2 * i + 1;
        }
        boolean[] lit = new boolean[n + 1];
        int[] queue = new int[n];
        int tail = 0;
        for (int room : chosen) {
            lit[room] = true;
            queue[tail++] = room;
        }
        List<Integer> counts = new ArrayList<>();
        int at = 0;
        while (at < tail) {
            int end = tail;
            counts.add(end - at);  // viz: second
            while (at < end) {
                int u = queue[at++];
                for (int e = head[u]; e >= 0; e = next[e]) {
                    if (!lit[to[e]]) {
                        lit[to[e]] = true;
                        queue[tail++] = to[e];
                    }
                }
            }
        }
        int[] result = new int[counts.size() + 1];
        for (int i = 0; i < counts.size(); i++) result[i] = counts.get(i);
        result[counts.size()] = n - tail;
        return result;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), k = in.nextInt();
        int[] chosen = new int[k];
        for (int i = 0; i < k; i++) chosen[i] = in.nextInt();
        int[] a = new int[m], b = new int[m];
        for (int i = 0; i < m; i++) {
            a[i] = in.nextInt();
            b[i] = in.nextInt();
        }
        int[] result = lampsPerSecond(n, a, b, chosen);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i + 1 < result.length; i++) out.append(i > 0 ? " " : "").append(result[i]);
        System.out.println(out);
        System.out.println(result[result.length - 1]);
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
