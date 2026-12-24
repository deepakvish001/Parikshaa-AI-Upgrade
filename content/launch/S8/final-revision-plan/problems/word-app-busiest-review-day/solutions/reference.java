import java.io.*;
import java.util.*;

public class Main {
    // Return {day, reviews} for the day with the most reviews.
    static int[] busiestDay(int[] learned, int[] gaps) {
        int[] days = new int[learned.length * gaps.length];
        int at = 0;
        for (int d : learned)
            for (int g : gaps) days[at++] = d + g;
        Arrays.sort(days);
        int bestDay = 0, best = 0, run = 0, last = 0;
        for (int day : days) {
            run = day == last ? run + 1 : 1;  // viz: review
            last = day;
            if (run > best) {
                best = run;
                bestDay = day;
            }
        }
        return new int[] {bestDay, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] learned = new int[n];
        int[] gaps = new int[k];
        for (int i = 0; i < n; i++) learned[i] = in.nextInt();
        for (int i = 0; i < k; i++) gaps[i] = in.nextInt();
        int[] answer = busiestDay(learned, gaps);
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
