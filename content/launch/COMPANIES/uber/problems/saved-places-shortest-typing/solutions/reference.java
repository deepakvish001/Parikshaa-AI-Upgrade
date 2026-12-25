import java.io.*;
import java.util.*;

public class Main {
    // names[i] and score[i] describe place i. Return one number per place.
    static int[] lettersNeeded(int k, String[] names, int[] score) {
        int n = names.length, total = 1;
        for (String s : names) total += s.length();
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        java.util.Arrays.sort(order, (a, b) -> score[a] != score[b] ? Integer.compare(score[b], score[a]) : names[a].compareTo(names[b]));
        int[][] child = new int[total][26];
        int[] count = new int[total];
        int[] answer = new int[n];
        int used = 1;
        for (int i : order) {
            int node = 0, best = -1;
            if (count[0] < k) best = 0;
            count[0]++;
            for (int depth = 1; depth <= names[i].length(); depth++) {
                int c = names[i].charAt(depth - 1) - 'a';
                if (child[node][c] == 0) child[node][c] = used++;
                node = child[node][c];
                if (best < 0 && count[node] < k) best = depth;
                count[node]++;
            }
            answer[i] = best;  // viz: done
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        String[] names = new String[n];
        int[] score = new int[n];
        for (int i = 0; i < n; i++) {
            names[i] = in.next();
            score[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : lettersNeeded(k, names, score)) out.append(x).append(' ');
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
