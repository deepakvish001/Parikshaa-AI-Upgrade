import java.io.*;
import java.util.*;

public class Main {
    // Pair i with its mirror j = n - 1 - i. A differing pair costs exactly 1 change; writing the
    // smaller letter on both sides gives the smallest palindrome. A char[] can be changed in place.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        char[] t = br.readLine().trim().toCharArray();
        int changes = 0;
        for (int i = 0; i < n / 2; i++) {
            int j = n - 1 - i;
            boolean same = t[i] == t[j];                                       // viz: pair
            if (!same) {
                char c = (char) Math.min(t[i], t[j]);
                t[i] = c;
                t[j] = c;
                changes++;                                                     // viz: fix
            }
        }
        StringBuilder out = new StringBuilder();
        out.append(changes).append('\n').append(t).append('\n');
        System.out.print(out);
    }
}
