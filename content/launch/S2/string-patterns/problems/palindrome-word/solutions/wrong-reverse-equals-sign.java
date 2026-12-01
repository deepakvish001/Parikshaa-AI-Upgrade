import java.io.*;
import java.util.*;

public class Main {
    // Wrong: builds the reversed word and compares with ==. In Java, == on two String objects asks
    // "are they the same object?", not "do they have the same letters?", so it is false every time.
    static boolean isPalindrome(String w) {
        String r = new StringBuilder(w).reverse().toString();
        return r == w;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String w = br.readLine().trim();
            out.append(isPalindrome(w) ? "YES" : "NO").append('\n');
        }
        System.out.print(out);
    }
}
