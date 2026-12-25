import java.io.*;
import java.util.*;

public class Main {
    // Players are 1..n, player 1 is at the top, 0 means nobody. Return a jersey number or -1.
    static int commonMentor(int n, int a, int b, int[] jersey, int[] left, int[] right) {
        int[] order = new int[n];
        order[0] = 1;
        int size = 1;
        for (int i = 0; i < size; i++) {
            int player = order[i];
            if (left[player] != 0) order[size++] = left[player];
            if (right[player] != 0) order[size++] = right[player];
        }
        int[] found = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) {
            int player = order[i];
            int mask = found[left[player]] | found[right[player]];
            if (jersey[player] == a) mask |= 1;
            if (jersey[player] == b) mask |= 2;
            found[player] = mask;  // viz: report
            if (mask == 3) return jersey[player];
        }
        return -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), a = in.nextInt(), b = in.nextInt();
        int[] jersey = new int[n + 1], left = new int[n + 1], right = new int[n + 1];
        for (int i = 1; i <= n; i++) {
            jersey[i] = in.nextInt();
            left[i] = in.nextInt();
            right[i] = in.nextInt();
        }
        System.out.println(commonMentor(n, a, b, jersey, left, right));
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
