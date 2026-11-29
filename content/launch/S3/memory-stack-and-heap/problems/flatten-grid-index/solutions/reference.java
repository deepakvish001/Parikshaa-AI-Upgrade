import java.io.*;

public class Main {
    // One flat array of r * c values, row after row. Cell (i, j), 1-based, is at (i - 1) * c + (j - 1).
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int r = readInt(in), c = readInt(in);
        int[] flat = new int[r * c];
        for (int k = 0; k < r * c; k++) flat[k] = readInt(in);
        int q = readInt(in);
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int i = readInt(in), j = readInt(in);
            int idx = (i - 1) * c + (j - 1);              // viz: idx
            out.append(flat[idx]).append('\n');           // viz: answer
        }
        System.out.print(out);
    }

    static int readInt(DataInputStream in) throws IOException {
        int ch = in.read();
        while (ch < '0' || ch > '9') ch = in.read();
        int value = 0;
        while (ch >= '0' && ch <= '9') {
            value = value * 10 + (ch - '0');
            ch = in.read();
        }
        return value;
    }
}
