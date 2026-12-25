import java.io.*;
import java.util.*;

public class Main {
    // Return {round, byes} for teams a and b among n teams.
    static int[] meetRound(int n, int a, int b) {
        int x = a - 1, y = b - 1, size = n;
        int number = 1, byes = 0;
        while (x / 2 != y / 2) {
            if (size % 2 == 1 && (x == size - 1 || y == size - 1)) byes++;
            x /= 2; y /= 2; size = (size + 1) / 2;  // viz: round
            number++;
        }
        return new int[] {number, byes};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt();
            int a = in.nextInt();
            int b = in.nextInt();
            int[] answer = meetRound(n, a, b);
            out.append(answer[0]).append(' ').append(answer[1]).append('\n');
        }
        System.out.print(out);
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
