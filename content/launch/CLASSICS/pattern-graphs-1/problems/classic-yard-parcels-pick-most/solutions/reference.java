import java.io.*;
import java.util.*;

public class Main {
    static int find(int[] parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    // parcel i lies on row r[i], column c[i]. Return how many parcels can be picked up.
    static int mostRemovable(int[] r, int[] c) {
        Map<Integer, Integer> rowId = new HashMap<>(), colId = new HashMap<>();
        int[] parent = new int[2 * r.length];
        int size = 0, joins = 0;
        for (int i = 0; i < r.length; i++) {
            Integer row = rowId.get(r[i]);
            if (row == null) {
                parent[size] = size;
                row = size++;
                rowId.put(r[i], row);
            }
            Integer col = colId.get(c[i]);
            if (col == null) {
                parent[size] = size;
                col = size++;
                colId.put(c[i], col);
            }
            int a = find(parent, row), b = find(parent, col);
            if (a != b) {
                parent[a] = b;  // viz: join
                joins++;
            }
        }
        return r.length - (size - joins);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] r = new int[n], c = new int[n];
        for (int i = 0; i < n; i++) {
            r[i] = in.nextInt();
            c[i] = in.nextInt();
        }
        System.out.println(mostRemovable(r, c));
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
