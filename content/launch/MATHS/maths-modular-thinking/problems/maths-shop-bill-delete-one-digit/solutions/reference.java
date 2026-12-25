import java.io.*;
import java.util.*;

public class Main {
    // Return {smallest remainder, position from 1}.
    static long[] bestDelete(String s, long k) {
        int n = s.length();
        long[] suf = new long[n + 1];
        long[] power = new long[n + 1];
        power[0] = 1 % k;
        for (int i = n - 1; i >= 0; i--) {
            int length = n - 1 - i;
            suf[i] = ((s.charAt(i) - '0') * power[length] + suf[i + 1]) % k;
            power[length + 1] = power[length] * 10 % k;
        }
        long best = k, pre = 0;
        int where = 0;
        for (int i = 0; i < n; i++) {
            long value = (pre * power[n - 1 - i] + suf[i + 1]) % k;  // viz: erase
            if (value < best) {
                best = value;
                where = i + 1;
            }
            pre = (pre * 10 + (s.charAt(i) - '0')) % k;
        }
        return new long[] {best, where};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        long k = in.nextLong();
        long[] answer = bestDelete(s, k);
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
