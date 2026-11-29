import java.io.*;
import java.util.*;

public class Main {
    static class MarkCount {
        int mark;
        int count;

        MarkCount(int mark, int count) {
            this.mark = mark;
            this.count = count;
        }
    }

    // Return the mark that appears most often, and how many times.
    // On a tie, return the smallest such mark.
    static MarkCount mostCommonMark(int[] marks) {
        // TODO: your code here
        return new MarkCount(0, 0);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        MarkCount r = mostCommonMark(marks);
        System.out.println(r.mark + " " + r.count);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
