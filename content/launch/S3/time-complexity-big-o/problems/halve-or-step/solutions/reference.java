import java.io.*;

public class Main {
    // n can be 10^18, so it must be long. An odd move is always followed by a halving,
    // so a number below 2^60 needs at most 2 * 60 moves.
    static int countMoves(long n) {
        int steps = 0;                // viz: start
        while (n > 1) {
            steps++;
            if (n % 2 == 0) {
                n /= 2;               // viz: halve
            } else {
                n -= 1;               // viz: step
            }
        }
        return steps;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long n = readLong(in);
            out.append(countMoves(n)).append('\n');   // viz: answer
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
