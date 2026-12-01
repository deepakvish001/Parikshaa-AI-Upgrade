import java.io.*;

public class Main {
    // Moves 1 - 2 = -1, 3 - 4 = -1, ...: every pair of moves goes 1 metre west.
    // n is up to 10^18, so everything is long.
    static long position(long n) {
        long pairs = n / 2;                // viz: pairs
        long pos;
        if (n % 2 == 0) {
            pos = -pairs;                  // viz: even
        } else {
            pos = -pairs + n;              // viz: odd
        }
        return pos;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = Long.parseLong(br.readLine().trim());   // viz: read
            out.append(position(n)).append('\n');            // viz: answer
        }
        System.out.print(out);
    }
}
