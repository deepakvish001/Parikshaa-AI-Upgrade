import java.io.*;
import java.util.*;

public class Main {
    static int[] biggestDrop(int n, int[] score) {
        int drops = 0, best = 0;
        for (int i = 1; i < n; i++) {
            int fall = score[i - 1] - score[i];  // viz: look
            if (fall > 0) {
                drops++;
                if (fall > best) best = fall;
            }
        }
        return new int[] {drops, best};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] score = new int[n];
        for (int i = 0; i < n; i++) score[i] = in.nextInt();
        int[] answer = biggestDrop(n, score);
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
