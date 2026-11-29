import java.io.*;
import java.util.*;

public class Main {
    // One tanker: a / b milligrams per litre, and its number in the input.
    // The fields are long, so a * o.b (up to 10^18) is computed in 64 bits.
    record Frac(long a, long b, int id) implements Comparable<Frac> {
        public int compareTo(Frac o) {
            long left = a * o.b, right = o.a * b;   // viz: cross
            if (left != right) return Long.compare(left, right);
            int tie = Integer.compare(id, o.id);   // viz: tie
            return tie;
        }
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) readLong(in);
        Frac[] f = new Frac[n];
        for (int k = 0; k < n; k++) {
            long a = readLong(in);
            long b = readLong(in);
            f[k] = new Frac(a, b, k + 1);
        }
        Arrays.sort(f);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            if (k > 0) out.append(' ');
            out.append(f[k].id());   // viz: emit
        }
        out.append('\n');
        System.out.print(out);
    }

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
