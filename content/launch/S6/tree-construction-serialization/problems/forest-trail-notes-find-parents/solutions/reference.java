import java.io.*;
import java.util.*;

public class Main {
    // notes holds 0 and 1. Return the parent of spot 1, spot 2, ...
    static int[] spotParents(int[] notes) {
        int[] parent = new int[notes.length / 2];
        int[] waiting = new int[notes.length + 2];
        int top = 1, spot = 0;
        for (int x : notes) {
            int owner = waiting[--top];
            if (x == 1) {
                parent[spot++] = owner;
                waiting[top++] = spot;
                waiting[top++] = spot;  // viz: new
            }
        }
        return parent;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] notes = new int[m];
        for (int i = 0; i < m; i++) notes[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int p : spotParents(notes)) out.append(p).append(' ');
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
