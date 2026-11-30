import java.io.*;

public class Main {
    // k can be 10^18: read it as a long with our own parser (StreamTokenizer would turn it into a double).
    static DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));

    static long nextLong() throws IOException {
        int c = in.read();
        while (c != -1 && (c < '0' || c > '9')) c = in.read();
        long v = 0;
        while (c >= '0' && c <= '9') {
            v = v * 10 + (c - '0');
            c = in.read();
        }
        return v;
    }

    public static void main(String[] args) throws IOException {
        int n = (int) nextLong();
        long k = nextLong();
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = nextLong();
        int r = (int) (k % n);                 // viz: shift
        StringBuilder out = new StringBuilder(11 * n + 1);
        for (int j = 0; j < n; j++) {
            if (j > 0) out.append(' ');
            out.append(a[(r + j) % n]);        // viz: place
        }
        out.append('\n');
        System.out.print(out);
    }
}
