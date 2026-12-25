import java.io.*;
import java.util.*;

public class Main {
    // Return {position, total sailing}.
    static long[] bestPier(int[] pos, int[] people) {
        int n = pos.length;
        long[][] islands = new long[n][];
        long everyone = 0, seen = 0, total = 0;
        for (int i = 0; i < n; i++) {
            islands[i] = new long[] {pos[i], people[i]};
            everyone += people[i];
        }
        Arrays.sort(islands, (a, b) -> Long.compare(a[0], b[0]));
        long pier = 0;
        for (long[] island : islands) {
            seen += island[1];  // viz: count
            if (2 * seen >= everyone) {
                pier = island[0];
                break;
            }
        }
        for (int i = 0; i < n; i++) total += people[i] * Math.abs(pos[i] - pier);
        return new long[] {pier, total};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] pos = new int[n], people = new int[n];
        for (int i = 0; i < n; i++) pos[i] = in.nextInt();
        for (int i = 0; i < n; i++) people[i] = in.nextInt();
        long[] answer = bestPier(pos, people);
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
