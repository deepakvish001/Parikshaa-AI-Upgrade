import java.io.*;

public class Main {
    // l + (l + 1) + ... + r = (l + r) * (r - l + 1) / 2.
    // One of the two factors is always even, so the division is exact.
    // |(l + r) * (r - l + 1)| is at most about 10^18: it fits in long.
    static long stripTotal(long l, long r) {
        long count = r - l + 1;          // viz: count
        long pair = l + r;               // viz: pair
        long total = pair * count / 2;   // viz: total
        return total;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = (int) readLong(in);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            long l = readLong(in);
            long r = readLong(in);
            out.append(stripTotal(l, r)).append('\n');   // viz: answer
        }
        System.out.print(out);
    }

    // Reads one whole number, with an optional minus sign.
    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c == ' ' || c == '\n' || c == '\r' || c == '\t') c = in.read();
        boolean negative = false;
        if (c == '-') {
            negative = true;
            c = in.read();
        }
        long value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return negative ? -value : value;
    }
}
