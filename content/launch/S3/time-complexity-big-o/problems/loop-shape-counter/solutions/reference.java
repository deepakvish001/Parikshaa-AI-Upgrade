import java.io.*;
import java.util.*;

public class Main {
    // n * n reaches 10^18, so n and every count are long. An int n would make n * n a 32-bit product.
    static long countRuns(char c, long n) {
        long runs = 0;
        if (c == 'A') {
            runs = n;                          // viz: shape-a
        } else if (c == 'B') {
            runs = n * n;                      // viz: shape-b
        } else if (c == 'C') {
            for (long i = 1; i <= n; i *= 2) {
                runs++;                        // viz: double
            }
        } else {
            runs = n * (n + 1) / 2;            // viz: shape-d
        }
        return runs;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            char c = st.nextToken().charAt(0);
            long n = Long.parseLong(st.nextToken());
            out.append(countRuns(c, n)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }
}
