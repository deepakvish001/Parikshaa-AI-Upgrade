import java.io.*;
import java.util.*;

public class Main {
    // key = digit sum, computed once when the record is made; value = the number itself (a long).
    record Item(int key, long value) {}

    static byte[] buf = new byte[1 << 16];
    static int bufLen = 0, bufPos = 0;
    static InputStream in = System.in;

    static int readByte() throws IOException {
        if (bufPos == bufLen) {
            bufLen = in.read(buf, 0, buf.length);
            bufPos = 0;
            if (bufLen <= 0) return -1;
        }
        return buf[bufPos++];
    }

    static long nextLong() throws IOException {
        int c = readByte();
        while (c < '0' || c > '9') c = readByte();
        long value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = readByte();
        }
        return value;
    }

    static int digitSum(long x) {
        int s = 0;
        while (x > 0) {
            s += (int) (x % 10);
            x /= 10;
        }
        return s;
    }

    public static void main(String[] args) throws IOException {
        int n = (int) nextLong();
        Item[] items = new Item[n];
        for (int i = 0; i < n; i++) {
            long value = nextLong();
            int key = digitSum(value);
            items[i] = new Item(key, value);   // viz: read
        }
        // Compare the keys, and the values only on a tie. Integer.compare and Long.compare never
        // subtract, and each level falls through only on 0: a consistent total order.
        Arrays.sort(items, (a, b) -> {
            if (a.key() != b.key()) return Integer.compare(a.key(), b.key());
            return Long.compare(a.value(), b.value());
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (Item it : items) {
            out.append(it.value()).append(' ');   // viz: emit
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }
}
