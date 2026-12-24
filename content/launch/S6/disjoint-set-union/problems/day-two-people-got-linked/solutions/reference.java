import java.io.*;
import java.util.*;

public class Main {
    // Return {friendship number, group size} for each question.
    static int[][] firstLinked(int n, int[][] friendships, int[][] questions) {
        int never = friendships.length + 1;
        int[] parent = new int[n + 1];
        int[] size = new int[n + 1];
        int[] when = new int[n + 1];
        int[] grown = new int[n + 1];
        for (int i = 0; i <= n; i++) {
            parent[i] = i;
            size[i] = 1;
            when[i] = never;
        }
        for (int i = 0; i < friendships.length; i++) {
            int a = friendships[i][0], b = friendships[i][1];
            while (parent[a] != a) a = parent[a];
            while (parent[b] != b) b = parent[b];
            if (a != b) {
                if (size[a] < size[b]) {
                    int hold = a;
                    a = b;
                    b = hold;
                }
                parent[b] = a;
                size[a] += size[b];
                when[b] = i + 1;
                grown[b] = size[a];
            }
            a = parent[a];  // viz: friend
        }
        int[][] answers = new int[questions.length][2];
        for (int i = 0; i < questions.length; i++) {
            int a = questions[i][0], b = questions[i][1];
            int time = 0, group = 1;
            while (a != b) {
                if (when[a] > when[b]) {
                    int hold = a;
                    a = b;
                    b = hold;
                }
                if (when[a] == never) {
                    time = -1;
                    group = 0;
                    break;
                }
                time = when[a];
                group = grown[a];
                a = parent[a];
            }
            answers[i] = new int[] {time, group};
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), m = in.nextInt(), p = in.nextInt();
        int[][] friendships = new int[m][2];
        int[][] questions = new int[p][2];
        for (int[] f : friendships) {
            f[0] = in.nextInt();
            f[1] = in.nextInt();
        }
        for (int[] f : questions) {
            f[0] = in.nextInt();
            f[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int[] row : firstLinked(n, friendships, questions)) out.append(row[0]).append(' ').append(row[1]).append('\n');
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
