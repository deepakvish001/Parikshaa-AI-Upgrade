import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = readInt(in);
        // ArrayList.add(index, x) shifts every item from index one slot right with 1 System.arraycopy:
        // O(size) per insert, fast in practice. Positions are 1-based, list indexes 0-based: index = p - 1.
        ArrayList<Integer> line = new ArrayList<>(q);
        for (int i = 0; i < q; i++) {
            int p = readInt(in);
            int x = readInt(in);
            line.add(p - 1, x);   // viz: ins
        }
        StringBuilder out = new StringBuilder();
        for (int x : line) {
            out.append(x).append(' ');   // viz: emit
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }

    // Reads one whole number (all numbers here are positive).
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
