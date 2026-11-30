import java.io.*;
import java.util.*;

public class Main {
    // Wrong: tries every p from 1 up, without checking that p divides n. Then a block may not
    // fit a whole number of times: for "aba", p = 2 passes the s[i] == s[i % p] test and 2 is
    // printed, but "ab" repeated never gives "aba".
    static int smallestBlock(String s) {
        int n = s.length();
        for (int p = 1; p <= n; p++) {
            boolean ok = true;
            for (int i = 0; i < n && ok; i++) {
                if (s.charAt(i) != s.charAt(i % p)) ok = false;
            }
            if (ok) return p;
        }
        return n;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(smallestBlock(br.readLine().trim())).append('\n');
        System.out.print(out);
    }
}
