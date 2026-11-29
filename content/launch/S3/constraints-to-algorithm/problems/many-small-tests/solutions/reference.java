import java.io.*;

public class Main {
    static final int MAXV = 1000000;
    // One table for all vans, made once. After each van we clear only the slots it used,
    // so the total work is O(sum of n), not O(t * 10^6).
    static boolean[] seen = new boolean[MAXV + 1];

    static int stops(int[] vals) {
        int count = 0;
        for (int v : vals) {
            if (!seen[v]) {
                seen[v] = true;
                count++;                          // viz: new
            }
        }
        for (int v : vals) {
            seen[v] = false;                      // viz: reset
        }
        return count;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = readInt(in);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            int n = readInt(in);
            int[] vals = new int[n];
            for (int i = 0; i < n; i++) vals[i] = readInt(in);
            out.append(stops(vals)).append('\n');     // viz: answer
        }
        System.out.print(out);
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
