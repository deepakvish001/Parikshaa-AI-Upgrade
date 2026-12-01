import java.io.*;
import java.util.*;

public class Main {
    // Wrong: a west cart fights only the one cart on top of the stack. If it wins,
    // it is pushed at once, without fighting the next east cart behind the loser.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        int[] st = new int[n];
        int size = 0;
        for (int i = 0; i < n; i++) {
            in.nextToken();
            int v = (int) in.nval;
            boolean alive = true;
            if (v < 0 && size > 0 && st[size - 1] > 0) {
                int top = st[size - 1];
                if (top < -v) size--;
                else if (top == -v) { size--; alive = false; }
                else alive = false;
            }
            if (alive) st[size++] = v;
        }
        StringBuilder out = new StringBuilder();
        out.append(size).append('\n');
        for (int i = 0; i < size; i++) {
            if (i > 0) out.append(' ');
            out.append(st[i]);
        }
        if (size > 0) out.append('\n');
        System.out.print(out);
    }
}
