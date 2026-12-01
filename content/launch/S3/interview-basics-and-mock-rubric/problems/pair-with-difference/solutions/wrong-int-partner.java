import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: every balance and k fit in an int, so the partner x + k is an int too.
    // For x = 2000000000 and k = 1000000000 it wraps to -1294967296, and if that
    // balance is in the list, a pair that does not exist is counted (sample 3: 2, not 1).
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int k = Integer.parseInt(next());
        HashMap<Integer, Integer> cnt = new HashMap<>();
        for (int i = 0; i < n; i++) cnt.merge(Integer.parseInt(next()), 1, Integer::sum);
        long ans = 0;
        for (Map.Entry<Integer, Integer> e : cnt.entrySet()) {
            long c = e.getValue();
            if (k == 0) ans += c * (c - 1) / 2;
            else ans += c * cnt.getOrDefault(e.getKey() + k, 0);
        }
        System.out.println(ans);
    }
}
