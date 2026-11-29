import java.io.*;

public class Main {
    // The largest r with r * r <= n. Math.sqrt on a double is only a guess:
    // a double keeps 53 bits, so n above 2^53 is rounded before sqrt sees it.
    // Then fix the guess with exact long checks. r <= 10^9 + 1, so (r + 1) * (r + 1) fits in long.
    static long squareSizes(long n) {
        long r = (long) Math.sqrt((double) n);  // viz: guess
        while (r * r > n) {
            r--;                                // viz: down
        }
        while ((r + 1) * (r + 1) <= n) {
            r++;
        }
        return r;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = readLong(in);
            out.append(squareSizes(n)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }

    // Reads one whole number digit by digit, so all 19 digits of 10^18 stay exact.
    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
