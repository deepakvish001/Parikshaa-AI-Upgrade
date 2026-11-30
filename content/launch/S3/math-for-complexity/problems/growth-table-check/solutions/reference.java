import java.io.*;

public class Main {
    // Every check compares by division or stops early, so no product ever passes B (at most 10^18).

    // Is 2^n <= B? Double p one step at a time and stop as soon as it would pass B.
    static boolean powerFits(long n, long B) {
        long p = 1;
        for (long k = 0; k < n; k++) {
            if (p > B / 2) return false;
            p = p * 2;                // viz: power
        }
        return true;
    }

    // Is n! <= B? Multiply by 2, 3, ... and stop as soon as the next product would pass B.
    static boolean factorialFits(long n, long B) {
        long f = 1;
        for (long i = 2; i <= n; i++) {
            if (f > B / i) return false;
            f = f * i;                // viz: fact
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            long n = readLong(in);
            long B = readLong(in);
            long L = 64 - Long.numberOfLeadingZeros(n);   // binary digits of n
            boolean[] fits = {
                n <= B,
                n * L <= B,               // at most 10^9 * 30, fits easily
                n <= B / n,               // n^2 <= B
                n * n <= B / n,           // n^3 <= B; n * n is at most 10^18
                powerFits(n, B),
                factorialFits(n, B)
            };
            StringBuilder line = new StringBuilder();
            for (int j = 0; j < 6; j++) {
                if (j > 0) line.append(' ');
                line.append(fits[j] ? "YES" : "NO");
            }
            out.append(line).append('\n');   // viz: answer
        }
        System.out.print(out);
    }

    // Reads one non-negative integer exactly (StreamTokenizer would turn 10^18 into a rounded double).
    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long x = 0;
        while (c >= '0' && c <= '9') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }
}
