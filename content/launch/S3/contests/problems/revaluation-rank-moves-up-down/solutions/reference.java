import java.io.*;
import java.util.*;

public class Main {
    static int bigger(int[] sorted, int x) {
        int lo = 0, hi = sorted.length;
        while (lo < hi) {
            int mid = (lo + hi) / 2;
            if (sorted[mid] <= x) lo = mid + 1;
            else hi = mid;
        }
        return sorted.length - lo;
    }

    static int[] rankMoves(int[] before, int[] after) {
        int[] oldSorted = before.clone(), newSorted = after.clone();
        Arrays.sort(oldSorted);
        Arrays.sort(newSorted);
        int up = 0, down = 0;
        for (int i = 0; i < before.length; i++) {
            int oldRank = bigger(oldSorted, before[i]) + 1;
            int newRank = bigger(newSorted, after[i]) + 1;
            if (newRank < oldRank) up++;  // viz: student
            if (newRank > oldRank) down++;
        }
        return new int[] {up, down};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] before = new int[n], after = new int[n];
        for (int i = 0; i < n; i++) before[i] = in.nextInt();
        for (int i = 0; i < n; i++) after[i] = in.nextInt();
        int[] answer = rankMoves(before, after);
        System.out.println(answer[0] + " " + answer[1]);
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
