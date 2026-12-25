import java.io.*;
import java.util.*;

public class Main {
    // Return the chosen beds, in order.
    static List<Long> drawBeds(int m, int n, int[] tokens) {
        int group = 0;
        long whole = 1;
        while (whole < n) {
            whole *= m;
            group++;
        }
        long limit = whole - whole % n;
        List<Long> beds = new ArrayList<>();
        for (int first = 0; first + group <= tokens.length; first += group) {
            long value = 0;
            for (int i = first; i < first + group; i++) value = value * m + tokens[i] - 1;
            if (value < limit) {  // viz: group
                beds.add(value % n + 1);
            }
        }
        return beds;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt(), n = in.nextInt(), r = in.nextInt();
        int[] tokens = new int[r];
        for (int i = 0; i < r; i++) tokens[i] = in.nextInt();
        List<Long> beds = drawBeds(m, n, tokens);
        StringBuilder out = new StringBuilder();
        for (long b : beds) out.append(b).append(' ');
        System.out.println(beds.size());
        if (!beds.isEmpty()) System.out.println(out.toString().trim());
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
