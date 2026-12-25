import java.io.*;
import java.util.*;

public class Main {
    // hostel[i] and branch[i] belong to student i.
    static long quizPairs(int[] hostel, int[] branch) {
        java.util.HashMap<Integer, Integer> inHostel = new java.util.HashMap<>();
        java.util.HashMap<Long, Integer> inBoth = new java.util.HashMap<>();
        long total = 0;
        for (int i = 0; i < hostel.length; i++) {
            long key = hostel[i] * 1000003L + branch[i];
            total += inHostel.getOrDefault(hostel[i], 0) - inBoth.getOrDefault(key, 0);  // viz: add
            inHostel.merge(hostel[i], 1, Integer::sum);
            inBoth.merge(key, 1, Integer::sum);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] hostel = new int[n];
        int[] branch = new int[n];
        for (int i = 0; i < n; i++) {
            hostel[i] = in.nextInt();
            branch[i] = in.nextInt();
        }
        System.out.println(quizPairs(hostel, branch));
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
