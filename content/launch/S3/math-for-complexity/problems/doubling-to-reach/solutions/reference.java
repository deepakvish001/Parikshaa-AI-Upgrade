import java.io.*;

public class Main {
    // Double a until it reaches b. While a < b <= 10^18, the doubled value 2a < 2 * 10^18
    // still fits in long (max about 9.2 * 10^18). At most 60 doublings per question.
    static int yearsNeeded(long a, long b) {
        int k = 0;                    // viz: start
        while (a < b) {
            a = a * 2;
            k = k + 1;                // viz: grow
        }
        return k;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            long a = readLong(in);
            long b = readLong(in);
            out.append(yearsNeeded(a, b)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }

    // Reads one whole number exactly. StreamTokenizer would turn 10^18 into a double and lose digits.
    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c == ' ' || c == '\n' || c == '\r' || c == '\t') c = in.read();
        long value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
