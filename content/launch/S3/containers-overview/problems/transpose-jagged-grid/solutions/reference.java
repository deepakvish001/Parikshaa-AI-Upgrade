import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int r = readInt(in);
        // cols.get(j) is column j of the old sheet, which becomes row j of the new one.
        // Each inner ArrayList grows with add, so it can have its own length.
        ArrayList<ArrayList<Integer>> cols = new ArrayList<>();
        for (int i = 0; i < r; i++) {
            int length = readInt(in);
            for (int j = 0; j < length; j++) {
                int x = readInt(in);
                if (j == cols.size()) {
                    cols.add(new ArrayList<>());   // viz: grow
                }
                cols.get(j).add(x);   // viz: place
            }
        }
        StringBuilder out = new StringBuilder();
        for (ArrayList<Integer> col : cols) {
            for (int t = 0; t < col.size(); t++) {
                if (t > 0) out.append(' ');
                out.append(col.get(t));
            }
            out.append('\n');   // viz: emit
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
