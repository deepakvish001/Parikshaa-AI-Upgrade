import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int t = readInt(in);
        StringBuilder out = new StringBuilder();
        for (int tc = 0; tc < t; tc++) {
            int n = readInt(in);
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = readInt(in);
            // 2 of the first 3 weights are the common weight.
            int common = (a[0] == a[1] || a[0] == a[2]) ? a[0] : a[1];        // viz: common
            for (int i = 0; i < n; i++) {
                if (a[i] != common) {
                    out.append(i + 1).append('\n');                            // viz: found
                    break;
                }
            }
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }

    static int readInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int r = 0;
        while (b >= '0' && b <= '9') { r = r * 10 + (b - '0'); b = in.read(); }
        return r;
    }
}
