import java.io.*;
import java.util.*;

public class Main {
    // Bug: t and w are int, so a.t * b.w is computed in 32 bits and overflows before Long.compare
    // ever sees it. 10^9 * 10^9 wraps around to a wrong (often negative) number.
    static class Job {
        int t, w;
    }

    public static void main(String[] args) throws IOException {
        final long MOD = 1_000_000_007L;
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Job[] jobs = new Job[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            jobs[i] = new Job();
            jobs[i].t = Integer.parseInt(st.nextToken());
            jobs[i].w = Integer.parseInt(st.nextToken());
        }
        Arrays.sort(jobs, (a, b) -> Long.compare(a.t * b.w, b.t * a.w));
        long clock = 0, total = 0;
        for (Job j : jobs) {
            clock += j.t;
            total = (total + j.w % MOD * (clock % MOD)) % MOD;
        }
        System.out.println(total);
    }
}
