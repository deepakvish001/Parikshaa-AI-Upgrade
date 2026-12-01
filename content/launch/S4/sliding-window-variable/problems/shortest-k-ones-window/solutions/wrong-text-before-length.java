import java.io.*;
import java.util.*;

// Mistake: compares the candidate stretches only as text, so a longer stretch such as 1001
// beats a shorter one such as 11 (it is smaller in dictionary order). The length must be
// compared first.
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken()), k = Integer.parseInt(st.nextToken());
        String s = br.readLine().trim();
        int ones = 0, l = 0;
        String best = null;
        for (int r = 0; r < n; r++) {
            if (s.charAt(r) == '1') ones++;
            while (ones > k) {
                if (s.charAt(l) == '1') ones--;
                l++;
            }
            while (l <= r && s.charAt(l) == '0') l++;
            if (ones == k && s.charAt(r) == '1') {
                String piece = s.substring(l, r + 1);
                if (best == null || piece.compareTo(best) < 0) best = piece;
            }
        }
        System.out.println(best == null ? "NONE" : best);
    }
}
