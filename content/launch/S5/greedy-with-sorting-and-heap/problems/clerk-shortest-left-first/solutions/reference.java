import java.io.*;
import java.util.*;

public class Main {
    // Request i arrives at minute arrive[i] and needs need[i] minutes of work.
    // The clerk may pause a request at any moment and switch to another one.
    // Rule: always work on the waiting request with the least work LEFT.
    static long smallestTotal(long[] arrive, long[] need) {
        int n = arrive.length;
        Integer[] order = new Integer[n];
        for (int j = 0; j < n; j++) order[j] = j;
        Arrays.sort(order, (a, b) -> Long.compare(arrive[a], arrive[b]));
        PriorityQueue<Long> left = new PriorityQueue<>();  // work left, smallest first
        int i = 0;
        long time = 0, total = 0;
        while (i < n || !left.isEmpty()) {
            if (left.isEmpty() && time < arrive[order[i]]) {
                time = arrive[order[i]];  // nobody is waiting: jump to the next arrival
            }
            while (i < n && arrive[order[i]] <= time) {
                left.add(need[order[i]]);
                i++;
            }
            long rem = left.poll();
            if (i == n || time + rem <= arrive[order[i]]) {
                time += rem;
                total += time;  // viz: finish
            } else {
                long nxt = arrive[order[i]];
                rem -= nxt - time;
                time = nxt;
                left.add(rem);  // viz: pause
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[] arrive = new long[n], need = new long[n];
            for (int j = 0; j < n; j++) {
                arrive[j] = in.nextLong();
                need[j] = in.nextLong();
            }
            out.append(smallestTotal(arrive, need)).append('\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
