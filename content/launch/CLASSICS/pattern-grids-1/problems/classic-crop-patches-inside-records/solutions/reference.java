import java.io.*;
import java.util.*;

public class Main {
    // record and crop are rows of '0' and '1'. Return the number of clean patches.
    static int countInside(char[][] record, char[][] crop) {
        int rows = crop.length, cols = crop[0].length;
        boolean[] seen = new boolean[rows * cols];
        int[] todo = new int[rows * cols];
        int[] dr = {-1, 1, 0, 0}, dc = {0, 0, -1, 1};
        int total = 0;
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (crop[i][j] != '1' || seen[i * cols + j]) continue;
                seen[i * cols + j] = true;
                int top = 0;
                todo[top++] = i * cols + j;
                int clean = 1;
                while (top > 0) {
                    int cell = todo[--top];  // viz: take
                    if (record[cell / cols][cell % cols] == '0') clean = 0;
                    for (int d = 0; d < 4; d++) {
                        int nr = cell / cols + dr[d], nc = cell % cols + dc[d];
                        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && crop[nr][nc] == '1' && !seen[nr * cols + nc]) {
                            seen[nr * cols + nc] = true;
                            todo[top++] = nr * cols + nc;
                        }
                    }
                }
                total += clean;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int rows = in.nextInt(), cols = in.nextInt();
        char[][] record = new char[rows][], crop = new char[rows][];
        for (int i = 0; i < rows; i++) record[i] = in.next().toCharArray();
        for (int i = 0; i < rows; i++) crop[i] = in.next().toCharArray();
        System.out.println(countInside(record, crop));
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
