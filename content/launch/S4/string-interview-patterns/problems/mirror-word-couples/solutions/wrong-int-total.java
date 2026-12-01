import java.io.*;
import java.util.*;

// Keeps the total in an int. When every word is a, there are n (n - 1), about 4 * 10^10, couples:
// far over 2^31 - 1, so the int wraps around and prints a wrong number.
public class Main {
    static boolean isMirror(String s, int a, int b) {
        while (a < b) {
            if (s.charAt(a) != s.charAt(b)) return false;
            a++;
            b--;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        String[] words = new String[n];
        for (int i = 0; i < n; i++) {
            String line = br.readLine();
            words[i] = line == null ? "" : line.trim();
        }
        HashMap<String, Integer> count = new HashMap<>();
        for (String w : words) count.merge(w, 1, Integer::sum);
        int total = 0;
        for (String w : words) {
            int L = w.length();
            String back = new StringBuilder(w).reverse().toString();
            for (int k = 0; k <= L; k++) {
                if (isMirror(w, k, L - 1)) {
                    Integer c = count.get(back.substring(L - k));
                    if (c != null) total += c;
                }
            }
            for (int m = 1; m <= L; m++) {
                if (isMirror(w, 0, m - 1)) {
                    Integer c = count.get(back.substring(0, L - m));
                    if (c != null) total += c;
                }
            }
            if (w.equals(back)) total -= 1;
        }
        System.out.println(total);
    }
}
