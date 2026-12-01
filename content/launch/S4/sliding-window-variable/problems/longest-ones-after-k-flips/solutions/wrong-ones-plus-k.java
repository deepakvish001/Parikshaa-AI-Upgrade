import java.io.*;
import java.util.*;

// Mistake: counts the 1s in the window and answers "ones + k", as if every change always adds a
// new day. When the window holds fewer than k zeros, the extra changes have nothing to change, so
// the answer comes out too big (even bigger than n).
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int best = 0, zeros = 0, ones = 0, l = 0;
        for (int r = 0; r < n; r++) {
            if (s.charAt(r) == '0') zeros++;
            else ones++;
            while (zeros > k) {
                if (s.charAt(l) == '0') zeros--;
                else ones--;
                l++;
            }
            best = Math.max(best, ones + k);
        }
        System.out.println(best);
    }
}
