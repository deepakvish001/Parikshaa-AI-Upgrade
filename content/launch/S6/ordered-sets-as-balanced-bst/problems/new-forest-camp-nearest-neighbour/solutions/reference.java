import java.io.*;
import java.util.*;

public class Main {
    // Return for each camp the distance to the nearest earlier camp (-1 for the first).
    static int[] nearestCamps(int[] spots) {
        TreeSet<Integer> camps = new TreeSet<>();
        int[] answers = new int[spots.length];
        for (int i = 0; i < spots.length; i++) {
            int x = spots[i];
            Integer ahead = camps.ceiling(x), behind = camps.floor(x);
            int best = -1;
            if (ahead != null) best = ahead - x;
            if (behind != null && (best < 0 || x - behind < best)) best = x - behind;
            camps.add(x);  // viz: camp
            answers[i] = best;
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] spots = new int[n];
        for (int i = 0; i < n; i++) spots[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int answer : nearestCamps(spots)) out.append(answer).append(' ');
        System.out.println(out.toString().trim());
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
