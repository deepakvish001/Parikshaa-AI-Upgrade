import java.io.*;
import java.util.*;

public class Main {
    // Return the letters of the decoded note.
    static String readNote(String s) {
        int n = s.length();
        int[] partner = new int[n];
        int[] open = new int[n];
        Arrays.fill(partner, -1);
        int top = 0;
        for (int j = 0; j < n; j++) {
            if (s.charAt(j) == '(') {
                open[top++] = j;
            } else if (s.charAt(j) == ')') {
                int i = open[--top];
                partner[i] = j; partner[j] = i;  // viz: pair
            }
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0, step = 1; i < n; i += step) {
            if (partner[i] >= 0) {
                i = partner[i];  // viz: jump
                step = -step;
            } else {
                out.append(s.charAt(i));  // viz: take
            }
        }
        return out.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        System.out.println(readNote(s));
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
