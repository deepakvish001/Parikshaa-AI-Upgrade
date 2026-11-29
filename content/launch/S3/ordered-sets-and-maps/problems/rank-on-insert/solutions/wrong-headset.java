import java.io.*;
import java.util.*;

public class Main {
    // Bug (speed): seen.headSet(v).size(). headSet is a view, and size() on a TreeSet view
    // walks every element in it, so each line costs O(k). On rising values the k-th line walks
    // k - 1 elements: about 3.2 * 10^9 steps for 8 * 10^4 values.
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        TreeSet<Integer> seen = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int v = readInt(in);
            out.append(seen.headSet(v).size()).append(i + 1 < n ? ' ' : '\n');
            seen.add(v);
        }
        System.out.print(out);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c != -1 && c < '0') c = in.read();
        int x = 0;
        while (c >= '0') {
            x = x * 10 + (c - '0');
            c = in.read();
        }
        return x;
    }
}
