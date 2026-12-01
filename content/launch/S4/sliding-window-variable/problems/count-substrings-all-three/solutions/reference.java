import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int[] cnt = new int[128];   // colours in the window s[left..right]
        int left = 0;
        long ans = 0;
        for (int right = 0; right < n; right++) {
            cnt[s.charAt(right)]++;
            // shrink while the window still holds all 3 colours
            while (cnt['R'] > 0 && cnt['G'] > 0 && cnt['B'] > 0) {
                cnt[s.charAt(left)]--;
                left++;
            }
            // pieces s[i..right] with i < left hold all 3 colours: there are left of them
            ans += left;   // viz: add
        }
        System.out.println(ans);
    }
}

// Reads tokens fast. You only call in.nextInt() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
