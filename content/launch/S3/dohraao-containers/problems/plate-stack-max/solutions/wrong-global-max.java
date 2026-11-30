import java.io.*;
import java.util.*;

public class Main {
    // Bug: keeps 1 variable for the heaviest plate. A push can raise it, but a pop never
    // lowers it (only an empty stack resets it), so after the heaviest plate is taken off the
    // program still prints its weight.
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int q = nextInt(in);
        ArrayDeque<Integer> plates = new ArrayDeque<>();
        int best = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int cmd = nextCmd(in);
            if (cmd == '+') {
                int w = nextInt(in);
                plates.push(w);
                best = Math.max(best, w);
            } else if (!plates.isEmpty()) {
                plates.pop();
                if (plates.isEmpty()) best = 0;
            }
            out.append(plates.isEmpty() ? "EMPTY" : String.valueOf(best)).append('\n');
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
