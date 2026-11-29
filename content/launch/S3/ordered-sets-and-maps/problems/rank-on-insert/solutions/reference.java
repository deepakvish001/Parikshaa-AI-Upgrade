import java.io.*;
import java.util.*;

public class Main {
    static int n;
    static int[] tree;

    // number of marked places in 1..j
    static int prefix(int j) {
        int s = 0;
        for (; j > 0; j -= j & -j) s += tree[j];
        return s;
    }

    static void bump(int j) {
        for (; j <= n; j += j & -j) tree[j]++;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        n = readInt(in);
        int[] v = new int[n];
        for (int i = 0; i < n; i++) v[i] = readInt(in);
        // Java has no order statistics tree (TreeSet.headSet(v).size() walks the view: O(k)).
        // So read everything first, sort a copy, and give each value its place 1..n in sorted
        // order. A Fenwick tree over the places counts the earlier values below a place.
        int[] sorted = v.clone();
        Arrays.sort(sorted);
        tree = new int[n + 1];
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            int p = Arrays.binarySearch(sorted, v[i]) + 1;
            out.append(prefix(p - 1));                                         // viz: count
            out.append(i + 1 < n ? ' ' : '\n');
            bump(p);                                                           // viz: add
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
