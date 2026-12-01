import java.io.*;
import java.util.*;

public class Main {
    // Wrong: makes the line small and uses ch - 'a' as a box for EVERY character. A space, a digit
    // or a comma gives a negative box number, and seen[-65] throws ArrayIndexOutOfBoundsException.
    static int countMissing(String line) {
        boolean[] seen = new boolean[26];
        int found = 0;
        String low = line.toLowerCase();
        for (int i = 0; i < low.length(); i++) {
            int c = low.charAt(i) - 'a';
            if (!seen[c]) {
                seen[c] = true;
                found++;
            }
        }
        return 26 - found;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int missing = countMissing(br.readLine());
        System.out.println(missing == 0 ? "YES" : String.valueOf(missing));
    }
}
