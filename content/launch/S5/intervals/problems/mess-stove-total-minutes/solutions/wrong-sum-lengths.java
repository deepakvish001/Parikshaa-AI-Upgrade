import java.io.*;
import java.util.*;

// Wrong: counts the burns correctly but adds up r - l of every job for the minutes,
// so a minute where two cooks use the stove is counted twice.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            long[][] jobs = new long[n][2];
            long total = 0;
            for (int i = 0; i < n; i++) {
                jobs[i][0] = in.nextLong();
                jobs[i][1] = in.nextLong();
                total += jobs[i][1] - jobs[i][0];
            }
            Arrays.sort(jobs, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
            long end = jobs[0][1];
            int burns = 1;
            for (int i = 1; i < n; i++) {
                if (jobs[i][0] <= end) end = Math.max(end, jobs[i][1]);
                else {
                    end = jobs[i][1];
                    burns++;
                }
            }
            out.append(total).append(' ').append(burns).append('\n');
        }
        System.out.print(out);
    }
}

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
