import java.io.*;
import java.util.*;

public class Main {
    // Bug: n is an int, so n * n and n * (n + 1) are 32-bit products.
    // They wrap from n = 46341 (shape B) and n = 65536 (shape D), even though the result is stored in a long.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            char c = st.nextToken().charAt(0);
            int n = Integer.parseInt(st.nextToken());
            long runs = 0;
            if (c == 'A') runs = n;
            else if (c == 'B') runs = n * n;
            else if (c == 'C') {
                for (long i = 1; i <= n; i *= 2) runs++;
            } else runs = n * (n + 1) / 2;
            out.append(runs).append('\n');
        }
        System.out.print(out);
    }
}
