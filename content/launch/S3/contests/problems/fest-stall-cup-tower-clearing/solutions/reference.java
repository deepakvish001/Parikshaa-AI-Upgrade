import java.io.*;
import java.util.*;

public class Main {
    // a holds the cups in the order they are put. Return the tower, bottom first.
    static int[] cupsLeft(int[] a) {
        int[] number = new int[a.length];
        int[] count = new int[a.length];
        int top = 0;
        for (int v : a) {
            if (top > 0 && number[top - 1] == v) count[top - 1]++;  // viz: grow
            else { number[top] = v; count[top++] = 1; }  // viz: new
            if (count[top - 1] == v) top--;  // viz: clear
        }
        int size = 0;
        for (int i = 0; i < top; i++) size += count[i];
        int[] tower = new int[size];
        int at = 0;
        for (int i = 0; i < top; i++)
            for (int j = 0; j < count[i]; j++) tower[at++] = number[i];
        return tower;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] tower = cupsLeft(a);
        StringBuilder out = new StringBuilder();
        out.append(tower.length).append('\n');
        for (int i = 0; i < tower.length; i++) out.append(i > 0 ? " " : "").append(tower[i]);
        System.out.println(out);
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
