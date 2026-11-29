import java.io.*;
import java.util.*;

public class Main {
    record Job(long t, long w) {}

    public static void main(String[] args) throws IOException {
        final long MOD = 1_000_000_007L;
        StreamTokenizer st = new StreamTokenizer(new BufferedInputStream(System.in, 1 << 16));
        st.resetSyntax();
        st.wordChars('0', '9');
        st.whitespaceChars(0, ' ');
        st.nextToken();
        int n = Integer.parseInt(st.sval);
        Job[] jobs = new Job[n];
        for (int i = 0; i < n; i++) {
            st.nextToken();
            long t = Long.parseLong(st.sval);
            st.nextToken();
            long w = Long.parseLong(st.sval);
            jobs[i] = new Job(t, w);   // viz: read
        }
        // The fields are long, so a.t() * b.w() is computed in 64 bits: at most 10^18, no overflow.
        // Long.compare compares the 2 products; it never subtracts them.
        Arrays.sort(jobs, (a, b) -> Long.compare(a.t() * b.w(), b.t() * a.w()));   // viz: sort
        long clock = 0, total = 0;
        for (Job j : jobs) {
            clock += j.t();
            total = (total + j.w() % MOD * (clock % MOD)) % MOD;   // viz: run
        }
        System.out.println(total);
    }
}
