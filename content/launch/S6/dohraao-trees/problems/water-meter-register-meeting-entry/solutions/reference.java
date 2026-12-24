import java.io.*;
import java.util.*;

public class Main {
    static int[] meetingEntries(int[] register, int[][] questions) {
        int n = register.length;
        int[] keys = register.clone();
        Arrays.sort(keys);
        int levels = 32 - Integer.numberOfLeadingZeros(n);
        int[][] table = new int[levels][n];
        for (int t = 0; t < n; t++) table[0][Arrays.binarySearch(keys, register[t])] = t;
        for (int level = 1; level < levels; level++) {
            int step = 1 << (level - 1);
            for (int i = 0; i + 2 * step <= n; i++)
                table[level][i] = Math.min(table[level - 1][i], table[level - 1][i + step]);
        }
        int[] answers = new int[questions.length];
        for (int k = 0; k < questions.length; k++) {
            int low = Arrays.binarySearch(keys, Math.min(questions[k][0], questions[k][1]));
            int high = Arrays.binarySearch(keys, Math.max(questions[k][0], questions[k][1]));
            int level = 31 - Integer.numberOfLeadingZeros(high - low + 1);
            int first = Math.min(table[level][low], table[level][high - (1 << level) + 1]);
            answers[k] = register[first];  // viz: answer
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] register = new int[n];
        for (int i = 0; i < n; i++) register[i] = in.nextInt();
        int[][] questions = new int[q][2];
        for (int k = 0; k < q; k++) {
            questions[k][0] = in.nextInt();
            questions[k][1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : meetingEntries(register, questions)) out.append(x).append('\n');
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
