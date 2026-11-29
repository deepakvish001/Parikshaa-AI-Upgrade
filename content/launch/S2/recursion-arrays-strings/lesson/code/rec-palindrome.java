import java.io.*;
import java.util.*;

public class Main {
    // Is s[i..j] a palindrome? Pass indices, not substrings.
    static boolean pal(String s, int i, int j) {
        if (i >= j) return true;                 // zero or one character left
        if (s.charAt(i) != s.charAt(j)) return false;
        return pal(s, i + 1, j - 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        while (st.hasMoreTokens()) {
            String s = st.nextToken();
            System.out.println(s + (pal(s, 0, s.length() - 1) ? " YES" : " NO"));
        }
    }
}
