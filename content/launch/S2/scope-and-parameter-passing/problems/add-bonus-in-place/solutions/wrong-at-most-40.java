import java.io.*;
import java.util.*;

public class Main {
    // Wrong: uses <= 40, so a student with exactly 40, who already passed,
    // also gets 5 marks and is counted.
    static int addBonus(int[] marks) {
        int changed = 0;
        for (int i = 0; i < marks.length; i++) {
            if (marks[i] <= 40) {
                marks[i] += 5;
                changed++;
            }
        }
        return changed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] marks = new int[n];
        for (int i = 0; i < n; i++) marks[i] = in.nextInt();
        int changed = addBonus(marks);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            if (i > 0) out.append(' ');
            out.append(marks[i]);
        }
        out.append('\n').append(changed);
        System.out.println(out);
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
