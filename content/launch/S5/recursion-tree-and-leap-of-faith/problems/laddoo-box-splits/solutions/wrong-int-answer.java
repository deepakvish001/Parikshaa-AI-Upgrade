import java.io.*;
import java.util.*;

public class Main {
    // Wrong: n fits in an int (2 * 10^9 < 2147483647), so the whole thing is int.
    // But 2 * n - 1 passes 2147483647 when n > 2^30 and wraps to a negative number.
    static int countBoxes(int n) {
        if (n == 1) return 1;
        return 2 * n - 1;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            int n = Integer.parseInt(br.readLine().trim());
            out.append(countBoxes(n)).append('\n');
        }
        System.out.print(out);
    }
}
