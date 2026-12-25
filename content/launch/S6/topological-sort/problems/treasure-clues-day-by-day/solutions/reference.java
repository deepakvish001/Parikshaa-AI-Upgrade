import java.io.*;
import java.util.*;

public class Main {
    // rule i says: clue v[i] needs clue u[i]. Return the number of clues of each day.
    static List<Integer> cluesPerDay(int n, int[] u, int[] v) {
        List<List<Integer>> after = new ArrayList<>();
        for (int i = 0; i <= n; i++) after.add(new ArrayList<>());
        int[] waiting = new int[n + 1];
        for (int i = 0; i < u.length; i++) {
            after.get(u[i]).add(v[i]);
            waiting[v[i]]++;
        }
        List<Integer> batch = new ArrayList<>(), days = new ArrayList<>();
        for (int c = 1; c <= n; c++)
            if (waiting[c] == 0) batch.add(c);
        while (!batch.isEmpty()) {
            days.add(batch.size());  // viz: day
            List<Integer> later = new ArrayList<>();
            for (int c : batch)
                for (int w : after.get(c))
                    if (--waiting[w] == 0) later.add(w);
            batch = later;
        }
        return days;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt();
        int[] u = new int[m], v = new int[m];
        for (int i = 0; i < m; i++) {
            u[i] = in.nextInt();
            v[i] = in.nextInt();
        }
        List<Integer> days = cluesPerDay(n, u, v);
        StringBuilder out = new StringBuilder();
        for (int d : days) out.append(d).append(' ');
        System.out.println(days.size());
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
