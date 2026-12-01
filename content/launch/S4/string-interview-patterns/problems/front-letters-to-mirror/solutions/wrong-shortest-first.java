import java.io.*;
import java.util.*;

public class Main {
    static boolean mirrorPrefix(char[] s, int len) {
        int a = 0, b = len - 1;
        while (a < b && s[a] == s[b]) { a++; b--; }
        return a >= b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        char[] s = br.readLine().trim().toCharArray();
        // Bug: tries the prefix lengths from 1 up and stops at the first mirror. A single letter is always a
        // mirror, so it always keeps 1 letter and adds n - 1 letters, far more than needed.
        int p = 0;
        for (int L = 1; L <= n; L++) {
            if (mirrorPrefix(s, L)) { p = L; break; }
        }
        StringBuilder out = new StringBuilder();
        out.append(n - p).append('\n');
        for (int i = n - 1; i >= p; i--) out.append(s[i]);
        out.append(s).append('\n');
        System.out.print(out);
    }
}
