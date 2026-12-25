import java.io.*;
import java.util.*;

public class Main {
    // Return the record of the toy after the swaps.
    static int[] turnedRecord(int[] record) {
        int m = record.length;
        int[] left = new int[m], right = new int[m], places = new int[m + 2];
        int top = 0;
        for (int i = 0; i < m; i++) {
            if (top > 0) {
                int place = places[--top];
                if (place % 2 == 0) left[place / 2] = i;
                else right[place / 2] = i;
            }
            if (record[i] != 0) {
                places[top++] = 2 * i + 1;
                places[top++] = 2 * i;
            }
        }
        int[] out = new int[m], stack = new int[m + 2], floors = new int[m + 2];
        int size = 1, count = 0;
        floors[0] = 1;
        while (size > 0) {
            int at = stack[--size];
            int floor = floors[size];
            out[count++] = record[at];  // viz: write
            if (record[at] != 0) {
                int a = floor % 2 == 1 ? right[at] : left[at];
                int b = floor % 2 == 1 ? left[at] : right[at];
                stack[size] = b;
                floors[size++] = floor + 1;
                stack[size] = a;
                floors[size++] = floor + 1;
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] record = new int[m];
        for (int i = 0; i < m; i++) record[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int x : turnedRecord(record)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
