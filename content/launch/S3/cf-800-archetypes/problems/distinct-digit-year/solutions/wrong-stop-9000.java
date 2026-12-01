import java.io.*;
import java.util.*;

public class Main {
    // Bug: "years go up to 9000", so the walk up stops at 9000 and prints -1 if it found
    // nothing. But the next year may be above 9000: after 8976 the next one is 9012.
    static boolean distinctDigits(int v) {
        boolean[] seen = new boolean[10];
        while (v > 0) {
            if (seen[v % 10]) return false;
            seen[v % 10] = true;
            v /= 10;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int y = Integer.parseInt(br.readLine().trim());
            int p = y - 1;
            while (p >= 1 && !distinctDigits(p)) p--;
            int q = -1;
            for (int v = y + 1; v <= 9000; v++) {
                if (distinctDigits(v)) {
                    q = v;
                    break;
                }
            }
            out.append(p >= 1 ? p : -1).append(' ').append(q).append('\n');
        }
        System.out.print(out);
    }
}
