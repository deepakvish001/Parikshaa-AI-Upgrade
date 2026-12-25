import java.io.*;
import java.util.*;

public class Main {
    // Ride i is driver[i] during [start[i], end[i]). Return {total, longest}.
    static long[] busyMinutes(int n, int k, int[] driver, int[] start, int[] end) {
        int[][] rides = new int[n][];
        for (int i = 0; i < n; i++) rides[i] = new int[] {driver[i], start[i], end[i]};
        Arrays.sort(rides, (a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
        List<int[]> events = new ArrayList<>();
        int i = 0;
        while (i < n) {
            int d = rides[i][0], left = rides[i][1], right = rides[i][2];
            i++;
            while (i < n && rides[i][0] == d && rides[i][1] <= right) {
                right = Math.max(right, rides[i][2]);
                i++;
            }
            events.add(new int[] {left, 1});
            events.add(new int[] {right, -1});
        }
        events.sort((a, b) -> Integer.compare(a[0], b[0]));
        long total = 0, best = 0, run = 0;
        int count = 0, last = 0;
        for (int[] event : events) {
            int time = event[0];
            if (time > last) {
                if (count >= k) {
                    total += time - last;
                    run += time - last;
                    best = Math.max(best, run);
                } else {
                    run = 0;
                }
                last = time;
            }
            count += event[1];  // viz: step
        }
        return new long[] {total, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] driver = new int[n], start = new int[n], end = new int[n];
        for (int i = 0; i < n; i++) {
            driver[i] = in.nextInt();
            start[i] = in.nextInt();
            end[i] = in.nextInt();
        }
        long[] answer = busyMinutes(n, k, driver, start, end);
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
