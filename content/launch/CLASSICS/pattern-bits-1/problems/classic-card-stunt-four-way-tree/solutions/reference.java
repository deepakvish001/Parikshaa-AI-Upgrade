import java.io.*;
import java.util.*;

public class Main {
    // rows holds strings of 0 and 1. Return the lines of the tree, root level first.
    static List<String> fourWay(String[] rows) {
        List<char[][]> layers = new ArrayList<>();
        int side = rows.length;
        char[][] first = new char[side][];
        for (int i = 0; i < side; i++) first[i] = rows[i].toCharArray();
        layers.add(first);
        while (side > 1) {
            side /= 2;
            char[][] below = layers.get(layers.size() - 1);
            char[][] above = new char[side][side];
            for (int i = 0; i < side; i++)
                for (int j = 0; j < side; j++) {
                    char a = below[2 * i][2 * j];
                    boolean same = a == below[2 * i][2 * j + 1] && a == below[2 * i + 1][2 * j] && a == below[2 * i + 1][2 * j + 1];
                    above[i][j] = same ? a : '*';
                }
            layers.add(above);
        }
        List<String> lines = new ArrayList<>();
        List<int[]> nodes = new ArrayList<>();
        nodes.add(new int[] {0, 0});
        int depth = layers.size() - 1;
        while (!nodes.isEmpty()) {
            StringBuilder line = new StringBuilder();
            List<int[]> later = new ArrayList<>();
            for (int[] node : nodes) {
                int i = node[0], j = node[1];
                char v = layers.get(depth)[i][j];
                line.append(v);  // viz: node
                if (v == '*') {
                    later.add(new int[] {2 * i, 2 * j});
                    later.add(new int[] {2 * i, 2 * j + 1});
                    later.add(new int[] {2 * i + 1, 2 * j});
                    later.add(new int[] {2 * i + 1, 2 * j + 1});
                }
            }
            lines.add(line.toString());
            nodes = later;
            depth--;
        }
        return lines;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] rows = new String[n];
        for (int i = 0; i < n; i++) rows[i] = in.next();
        System.out.println(String.join("\n", fourWay(rows)));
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
