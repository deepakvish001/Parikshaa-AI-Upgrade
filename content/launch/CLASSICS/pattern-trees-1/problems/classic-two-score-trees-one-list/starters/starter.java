import java.io.*;
import java.util.*;

public class Main {
    static int pushLeft(int[] path, int size, int[] left, int u) {
        while (u != 0) {
            path[size++] = u;
            u = left[u];
        }
        return size;
    }

    // Index 0 is unused; node 1 is the root if the tree has a node. Return all keys in order.
    static int[] mergedScores(int[] key1, int[] left1, int[] right1, int[] key2, int[] left2, int[] right2) {
        // TODO: your code here
        return new int[0];
    }

    static void build(int[] key, int[] left, int[] right) {
        int[] path = new int[key.length];
        int size = 0;
        for (int i = 1; i < key.length; i++) {
            if (size > 0) {
                if (key[i] < key[path[size - 1]]) {
                    left[path[size - 1]] = i;
                } else {
                    int above = path[--size];
                    while (size > 0 && key[path[size - 1]] < key[i]) above = path[--size];
                    right[above] = i;
                }
            }
            path[size++] = i;
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
