import java.io.*;
import java.util.*;

public class Main {
    // d[i], c[i]: minutes and cut-off of lot i+1. Return the smallest sum of finishing minutes, or -1.
    static long leastBoard(int[] d, int[] c) {
        int n = d.length;
        int[][] lots = new int[n][];
        long clock = 0, answer = 0;
        for (int i = 0; i < n; i++) {
            lots[i] = new int[] {c[i], d[i]};
            clock += d[i];
        }
        Arrays.sort(lots, (a, b) -> Integer.compare(b[0], a[0]));
        PriorityQueue<Integer> ready = new PriorityQueue<>(Collections.reverseOrder());
        int at = 0;
        for (int place = 0; place < n; place++) {
            while (at < n && lots[at][0] >= clock) ready.add(lots[at++][1]);
            if (ready.isEmpty()) return -1;
            int longest = ready.poll();
            answer += clock;
            clock -= longest;  // viz: last
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] d = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) d[i] = in.nextInt();
        for (int i = 0; i < n; i++) c[i] = in.nextInt();
        System.out.println(leastBoard(d, c));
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
