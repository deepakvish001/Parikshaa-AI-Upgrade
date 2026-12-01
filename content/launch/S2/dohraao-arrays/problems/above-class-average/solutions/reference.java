import java.io.*;
import java.util.*;

public class Main {
    // marks > total / n is the same as marks * n > total, with no fraction. The sum needs 64 bits.
    static ArrayList<String> aboveAverage(String[] names, long[] marks, int n) {
        long total = 0;
        ArrayList<String> above = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            total += marks[i];  // viz: add
        }
        for (int i = 0; i < n; i++) {
            if (marks[i] * n > total) {  // viz: check
                above.add(names[i]);
            }
        }
        return above;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        long[] marks = new long[n];
        for (int i = 0; i < n; i++) {
            names[i] = in.next();
            marks[i] = in.nextLong();
        }
        ArrayList<String> above = aboveAverage(names, marks, n);
        if (above.isEmpty()) {
            System.out.println("NONE");
        } else {
            System.out.println(String.join(" ", above));
        }
    }
}

// Reads words and numbers fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong().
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
