import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps the box sizes in int. Any n above 2^31 - 1 is cut to its low 32 bits,
    // so the program answers for a different (often negative) size.
    static int countSizes(int lo, int hi, int last) {
        int fresh = 0;
        if (hi < last) {
            fresh++;
            last = hi;
        }
        if (lo < last) {
            fresh++;
            last = lo;
        }
        if (hi <= 1) return fresh;
        int small = (lo > 1) ? lo : hi;
        return fresh + countSizes(small / 2, (hi + 1) / 2, last);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = (int) Long.parseLong(br.readLine().trim());
            out.append(countSizes(n, n, Integer.MAX_VALUE)).append('\n');
        }
        System.out.print(out);
    }
}
