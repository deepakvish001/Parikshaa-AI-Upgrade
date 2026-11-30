import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = Integer.parseInt(next(in)), q = Integer.parseInt(next(in));
        // ArrayList keeps the order and the repeats. The trap: remove(int) removes by INDEX,
        // remove(Object) removes the first copy of a VALUE. Here both commands end in remove(int
        // index): indexOf(x) turns a value into the index of its first copy.
        ArrayList<Integer> a = new ArrayList<>(n);
        for (int j = 0; j < n; j++) a.add(Integer.parseInt(next(in)));
        int missed = 0;
        for (int k = 0; k < q; k++) {
            String op = next(in);
            int x = Integer.parseInt(next(in));
            if (op.equals("drop-at")) {
                int i = x - 1;                    // positions in the input start at 1
                a.remove(i);                                                   // viz: at
            } else {
                int i = a.indexOf(x);             // the first copy, or -1
                if (i >= 0) {
                    a.remove(i);                                               // viz: value
                } else {
                    missed++;                                                  // viz: miss
                }
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < a.size(); i++) {
            if (i > 0) out.append(' ');
            out.append(a.get(i));
        }
        if (a.isEmpty()) out.append("EMPTY");
        out.append('\n');
        System.out.print(out);
    }

    static String next(DataInputStream in) throws IOException {
        StringBuilder sb = new StringBuilder();
        int c = in.read();
        while (c == ' ' || c == '\n' || c == '\r') c = in.read();
        while (c != -1 && c != ' ' && c != '\n' && c != '\r') {
            sb.append((char) c);
            c = in.read();
        }
        return sb.toString();
    }
}
