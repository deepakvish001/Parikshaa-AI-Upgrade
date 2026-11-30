import java.io.*;

public class Main {
    // Every pair i < j once: n * (n - 1) / 2 checks, about 4.5 * 10^6 for n = 3000.
    // Strictly greater: equal tokens are not out of order.
    static long outOfOrder(int[] a) {
        long total = 0;
        int n = a.length;
        for (int i = 0; i < n; i++) {
            int ai = a[i];                 // viz: pick
            for (int j = i + 1; j < n; j++) {
                if (ai > a[j]) {
                    total++;               // viz: hit
                }
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = readInt(in);
        long answer = outOfOrder(a);       // viz: answer
        System.out.print(answer + "\n");
    }

    // Reads one whole number (the input has no negative numbers).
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
