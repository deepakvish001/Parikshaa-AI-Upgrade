import java.io.*;
import java.util.*;

public class Main {
    // Wrong: keeps c in int. C(34, 17) = 2333606220 is already bigger than
    // 2147483647, and c * (n - i) overflows even earlier.
    static int nCr(int n, int r) {
        if (r > n - r) r = n - r;
        int c = 1;
        for (int i = 0; i < r; i++) {
            c = c * (n - i) / (i + 1);
        }
        return c;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken()), r = Integer.parseInt(st.nextToken());
            out.append(nCr(n, r)).append('\n');
        }
        System.out.print(out);
    }
}
