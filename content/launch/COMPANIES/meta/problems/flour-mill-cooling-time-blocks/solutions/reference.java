import java.io.*;
import java.util.*;

public class Main {
    // jobs[i] is {s, e}. Return {runs, busy minutes}.
    static long[] millBlocks(int n, long q, long[][] jobs) {
        java.util.Arrays.sort(jobs, (a, b) -> Long.compare(a[0], b[0]));
        long start = jobs[0][0], finish = jobs[0][1], total = 0, runs = 1;
        for (long[] job : jobs) {
            if (job[0] <= finish + (finish - start) / q) {
                finish = Math.max(finish, job[1]);  // viz: join
            } else {
                total += finish - start + (finish - start) / q;
                runs++;
                start = job[0]; finish = job[1];  // viz: join2
            }
        }
        total += finish - start + (finish - start) / q;
        return new long[] {runs, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long q = in.nextLong();
        long[][] jobs = new long[n][2];
        for (int i = 0; i < n; i++) {
            jobs[i][0] = in.nextLong();
            jobs[i][1] = in.nextLong();
        }
        long[] answer = millBlocks(n, q, jobs);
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
