import java.io.*;
import java.util.*;

public class Main {
    // table holds n rows of 0 and 1. Change it into the smallest table.
    static void smallestTable(int n, char[][] table) {
        int[] came = new int[n], line = new int[n];
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (table[i][j] == '0') continue;
                Arrays.fill(came, -2);
                came[j] = -1;
                line[0] = j;
                int size = 1, last = -1;
                for (int head = 0; head < size; head++) {  // viz: search
                    int v = line[head];
                    if (v > j && table[v][i] == '1') {
                        last = v;
                        break;
                    }
                    for (int w = i + 1; w < n; w++) {
                        if (table[v][w] == '1' && came[w] == -2) {
                            came[w] = v;
                            line[size++] = w;
                        }
                    }
                }
                if (last < 0) continue;
                table[i][j] = '0';
                table[j][i] = '1';
                int loser = i;
                while (last >= 0) {
                    table[last][loser] = '0';
                    table[loser][last] = '1';
                    loser = last;
                    last = came[last];
                }
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        char[][] table = new char[n][];
        for (int i = 0; i < n; i++) table[i] = in.next().toCharArray();
        smallestTable(n, table);
        for (char[] row : table) System.out.println(new String(row));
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
