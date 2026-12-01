import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int k = readInt(in);
        // ArrayDeque: addLast and pollFirst are amortised O(1). ArrayList.remove(0) would shift every item: O(k).
        ArrayDeque<Integer> window = new ArrayDeque<>();
        // Up to 10^5 readings of 10^9 each: 10^14, far past the int limit 2147483647. So long.
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int x = readInt(in);
            window.addLast(x);
            total += x;   // viz: push
            if (window.size() > k) {
                int old = window.pollFirst();
                total -= old;   // viz: pop
            }
            out.append(total).append('\n');   // viz: emit
        }
        System.out.print(out);
    }

    // Reads one whole number (no minus sign in this problem).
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
