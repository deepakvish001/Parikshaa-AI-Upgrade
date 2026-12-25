import java.io.*;
import java.util.*;

public class Main {
    // t[1..n] are start times in ms; rule i says before[i] finishes before after[i] begins.
    static long[] bootTime(int n, int[] t, int[] before, int[] after) {
        int m = before.length;
        int[] head = new int[n + 1];
        int[] next = new int[m];
        int[] waits = new int[n + 1];
        Arrays.fill(head, -1);
        for (int i = 0; i < m; i++) {
            next[i] = head[before[i]];
            head[before[i]] = i;
            waits[after[i]]++;
        }
        long[] begin = new long[n + 1];
        int[] ready = new int[n];
        int size = 0;
        for (int s = 1; s <= n; s++)
            if (waits[s] == 0) ready[size++] = s;
        long last = 0;
        for (int at = 0; at < size; at++) {
            int s = ready[at];
            long finish = begin[s] + t[s];
            last = Math.max(last, finish);  // viz: done
            for (int i = head[s]; i >= 0; i = next[i]) {
                int b = after[i];
                begin[b] = Math.max(begin[b], finish);
                if (--waits[b] == 0) ready[size++] = b;
            }
        }
        if (size < n) return new long[] {-1, n - size};
        return new long[] {last, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] t = new int[n + 1];
        for (int s = 1; s <= n; s++) t[s] = in.nextInt();
        int[] before = new int[m];
        int[] after = new int[m];
        for (int i = 0; i < m; i++) {
            before[i] = in.nextInt();
            after[i] = in.nextInt();
        }
        long[] answer = bootTime(n, t, before, after);
        System.out.println(answer[0] + " " + answer[1]);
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
