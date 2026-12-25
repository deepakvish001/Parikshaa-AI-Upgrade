import java.io.*;
import java.util.*;

public class Main {
    static int[] runnerUp(int n, int[] score) {
        int top = -1, second = -1, many = 0, topMany = 0;
        for (int i = 0; i < n; i++) {
            int x = score[i];  // viz: look
            if (x > top) {
                second = top; many = topMany;
                top = x; topMany = 1;
            } else if (x == top) {
                topMany++;
            } else if (x > second) {
                second = x; many = 1;
            } else if (x == second) {
                many++;
            }
        }
        if (second == -1) many = 0;
        return new int[] {second, many};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] score = new int[n];
        for (int i = 0; i < n; i++) score[i] = in.nextInt();
        int[] answer = runnerUp(n, score);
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
