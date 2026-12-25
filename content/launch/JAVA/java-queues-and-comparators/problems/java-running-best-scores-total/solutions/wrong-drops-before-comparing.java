import java.io.*;
import java.util.*;

class BestTotal {
    private final int k;
    private final PriorityQueue<Integer> best = new PriorityQueue<>();
    private long total = 0;

    BestTotal(int k) {
        this.k = k;
    }

    long add(int score) {
        if (best.size() == k) total -= best.poll();
        best.offer(score);
        total += score;
        return total;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        BestTotal trials = new BestTotal(k);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) out.append(trials.add(in.nextInt())).append('\n');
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
