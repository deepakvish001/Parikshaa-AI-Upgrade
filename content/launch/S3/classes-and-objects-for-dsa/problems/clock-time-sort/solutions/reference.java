import java.io.*;
import java.util.*;

public class Main {
    // One time of the day, parsed once into seconds since midnight (0 .. 86399).
    record Time(int sec) implements Comparable<Time> {
        static Time of(int h, int m, int s) {
            return new Time(h * 3600 + m * 60 + s);
        }

        public int compareTo(Time o) {
            return Integer.compare(sec, o.sec);
        }

        // HH:MM:SS with leading zeros.
        void write(StringBuilder out) {
            int[] parts = {sec / 3600, sec / 60 % 60, sec % 60};
            for (int k = 0; k < 3; k++) {
                if (k > 0) out.append(':');
                out.append((char) ('0' + parts[k] / 10)).append((char) ('0' + parts[k] % 10));
            }
            out.append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        Time[] times = new Time[n];
        for (int i = 0; i < n; i++) {
            int h = readInt(in);
            int m = readInt(in);
            int s = readInt(in);
            times[i] = Time.of(h, m, s);   // viz: parse
        }
        Arrays.sort(times);   // viz: sort
        StringBuilder out = new StringBuilder(n * 9);
        for (Time t : times) {
            t.write(out);   // viz: emit
        }
        System.out.print(out);
    }

    // Reads the next whole number; ':' and whitespace both end a number.
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
