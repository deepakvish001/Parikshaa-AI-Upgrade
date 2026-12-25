import java.io.*;
import java.util.*;

public class Main {
    // Fill pile with the grades, bottom to top, and return how many there are.
    static int tieBags(int[] grades, int[] pile) {
        int size = 0;
        for (int g : grades) {
            int grade = g;
            while (size > 0 && pile[size - 1] == grade) {
                size--;
                grade++;
            }
            pile[size++] = grade;  // viz: put
        }
        return size;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] grades = new int[n];
        for (int i = 0; i < n; i++) grades[i] = in.nextInt();
        int[] pile = new int[n];
        int size = tieBags(grades, pile);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < size; i++) out.append(i > 0 ? " " : "").append(pile[i]);
        System.out.println(size);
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
