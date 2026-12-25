import java.io.*;
import java.util.*;

public class Main {
    // One number for each group: 1 for A, 2 for B, 4 for +.
    static ArrayList<Integer> codes(String text) {
        ArrayList<Integer> out = new ArrayList<>();
        int value = 0;
        for (int i = 0; i < text.length(); i++) {
            char ch = text.charAt(i);
            if (ch == 'A') value |= 1;
            else if (ch == 'B') value |= 2;
            else if (ch == '+' || ch == '-') {
                out.add(value | (ch == '+' ? 4 : 0));
                value = 0;
            }
        }
        return out;
    }

    // Return {patients served, position of the first bag left or 0}.
    static int[] serveLine(String bags, String patients) {
        // TODO: your code here
        return new int[] {0, 0};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        // read the input, solve, print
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
