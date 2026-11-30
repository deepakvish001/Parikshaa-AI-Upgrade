import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int t = in.nextInt();                    // viz: read-t
        StringBuilder sb = new StringBuilder();
        for (int tc = 1; tc <= t; tc++) {
            int a = in.nextInt();
            int b = in.nextInt();                // viz: read-ab
            int count = 0;                       // viz: reset
            for (int x = a; x <= b; x++) {
                if (x < 2) continue;             // 1 is not prime
                boolean isPrime = true;
                for (int d = 2; d * d <= x; d++) {
                    if (x % d == 0) {
                        isPrime = false;
                        break;                   // leaves only the inner loop
                    }
                }
                if (isPrime) {
                    count++;                     // viz: found
                }
            }
            sb.append(count).append('\n');       // viz: print
        }
        System.out.print(sb);
    }
}


// Reads numbers and words from the input. You do not need to change it.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st = new StringTokenizer("");

    String next() {
        try {
            while (!st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return st.nextToken();
    }

    // The rest of the current line (or the next line, if this one is used up).
    String nextLine() {
        try {
            if (st.hasMoreTokens()) {
                String rest = st.nextToken("\n").trim();
                st = new StringTokenizer("");
                return rest;
            }
            return br.readLine();
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
    }

    int nextInt() { return Integer.parseInt(next()); }
    long nextLong() { return Long.parseLong(next()); }
    double nextDouble() { return Double.parseDouble(next()); }
}
