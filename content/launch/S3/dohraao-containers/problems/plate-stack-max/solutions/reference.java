import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = nextInt(in);
        // 2 int arrays used as stacks with 1 shared height h: plates[i] is a weight and best[i]
        // the heaviest of plates 0..i. No boxing, and a pop is just h--. ArrayDeque<int[]>
        // would also work; the old Stack class works too but is synchronized and slower.
        int[] plates = new int[q];
        int[] best = new int[q];
        int h = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int cmd = nextCmd(in);
            if (cmd == '+') {
                int w = nextInt(in);
                plates[h] = w;
                best[h] = (h == 0 || w > best[h - 1]) ? w : best[h - 1];
                h++;                                                           // viz: push
            } else if (h > 0) {
                h--;                                                           // viz: pop
            }
            if (h > 0) {
                out.append(best[h - 1]).append('\n');                          // viz: show
            } else {
                out.append("EMPTY\n");                                         // viz: empty
            }
        }
        System.out.print(out);
    }

    private static int nextCmd(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '+' && b != '-') b = in.read();
        return b;
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int ret = 0, b = in.read();
        while (b < '0') b = in.read();
        while (b >= '0') {
            ret = ret * 10 + (b - '0');
            b = in.read();
        }
        return ret;
    }
}
