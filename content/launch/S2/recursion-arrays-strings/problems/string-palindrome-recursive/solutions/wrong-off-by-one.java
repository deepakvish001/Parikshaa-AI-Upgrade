import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares s[i] with s[n - i] instead of s[n - 1 - i]. At i = 0 it reads s[n],
    // one past the last letter, so any word of 2 or more letters throws StringIndexOutOfBoundsException.
    static boolean isPal(String s, int i) {
        int n = s.length();
        if (i >= n / 2) return true;
        if (s.charAt(i) != s.charAt(n - i)) return false;
        return isPal(s, i + 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String w = br.readLine().trim();
            out.append(isPal(w, 0) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
