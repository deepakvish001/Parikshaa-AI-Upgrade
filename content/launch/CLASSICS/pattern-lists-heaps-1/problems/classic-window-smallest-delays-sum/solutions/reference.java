import java.io.*;
import java.util.*;

public class Main {
    // Return the sum of the x smallest delays of every stretch of m trains.
    static long[] smallestSums(int[] delays, int m, int x) {
        int n = delays.length, count = 0;
        // one number per train: delay first, then place
        PriorityQueue<Long> low = new PriorityQueue<>(Collections.reverseOrder());
        PriorityQueue<Long> high = new PriorityQueue<>();
        boolean[] chosen = new boolean[n];
        long total = 0;
        long[] answer = new long[n - m + 1];
        for (int i = 0; i < n; i++) {
            int left = i - m;  // viz: arrive
            if (left >= 0 && chosen[left]) {
                count--;
                total -= delays[left];
            }
            while (!low.isEmpty() && low.peek() % 65536 <= left) low.poll();
            long now = delays[i] * 65536L + i;
            if (!low.isEmpty() && now < low.peek()) {
                low.add(now);
                chosen[i] = true;
                count++;
                total += delays[i];
            } else {
                high.add(now);
            }
            while (count > x) {
                while (low.peek() % 65536 <= left) low.poll();
                long t = low.poll();
                chosen[(int) (t % 65536)] = false;
                count--;
                total -= t / 65536;
                high.add(t);
            }
            while (count < x && !high.isEmpty()) {
                long t = high.poll();
                if (t % 65536 <= left) continue;
                low.add(t);
                chosen[(int) (t % 65536)] = true;
                count++;
                total += t / 65536;
            }
            if (i >= m - 1) answer[i - m + 1] = total;  // viz: score
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int m = in.nextInt();
        int x = in.nextInt();
        int[] delays = new int[n];
        for (int i = 0; i < n; i++) delays[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (long s : smallestSums(delays, m, x)) out.append(s).append(' ');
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
