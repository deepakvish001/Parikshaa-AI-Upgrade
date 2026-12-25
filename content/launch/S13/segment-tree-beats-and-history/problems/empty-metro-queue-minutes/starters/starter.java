import java.io.*;
import java.util.*;

public class Main {

    // minutes: {l, r, v}. questions: {p, s, e}. Return the answers in the order of the questions.
    static int[] emptyMinutes(int[] people, int[][] minutes, int[][] questions) {
        // TODO: your code here
        return new int[questions.length];
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), w = in.nextInt(), d = in.nextInt(), c = in.nextInt(), h = in.nextInt();
        int[] people = new int[n];
        for (int i = 0; i < n; i++) people[i] = in.nextInt();
        int[][] minutes = new int[w * d][], questions = new int[c * h][];
        for (int j = 0; j < w * d; j++) {
            minutes[j] = j < w ? new int[] {in.nextInt(), in.nextInt(), in.nextInt()} : minutes[j - w];
        }
        for (int i = 0; i < c * h; i++) {
            if (i % h == 0) questions[i] = new int[] {in.nextInt(), in.nextInt(), in.nextInt()};
            else questions[i] = new int[] {questions[i - 1][0] + 1, questions[i - 1][1], questions[i - 1][2]};
        }
        StringBuilder sb = new StringBuilder();
        for (int a : emptyMinutes(people, minutes, questions)) sb.append(a).append('\n');
        System.out.print(sb);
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
