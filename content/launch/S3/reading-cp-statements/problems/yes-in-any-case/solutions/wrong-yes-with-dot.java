import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    static boolean oneOff(String s, int wb, int lb, int len) {
        int i = 0;
        while (i < len && s.charAt(wb + i) == s.charAt(lb + i)) i++;
        for (int k = i; k < len; k++)
            if (s.charAt(wb + k) != s.charAt(lb + k + 1)) return false;
        return true;
    }

    // Bug: the logic is right, but it prints "Yes." and "No." like a sentence.
    // "Any case" allows yes, Yes or YES; it does not allow a dot: "Yes." is a
    // different word, so every line is wrong.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(next());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            String s = next();
            boolean ans = false;
            if (n % 2 == 1 && n >= 3) {
                int m = n / 2;
                ans = oneOff(s, 0, m, m) || oneOff(s, m + 1, 0, m);
            }
            out.append(ans ? "Yes." : "No.").append('\n');
        }
        System.out.print(out);
    }
}
