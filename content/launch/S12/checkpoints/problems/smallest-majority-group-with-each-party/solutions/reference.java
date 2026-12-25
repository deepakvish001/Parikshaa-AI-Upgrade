import java.io.*;
import java.util.*;

public class Main {
    // Return, for each party, the size of the smallest ruling group that has it.
    static int[] smallestGroups(int[] seats) {
        int n = seats.length;
        int[] order = seats.clone();
        Arrays.sort(order);
        long total = 0;
        for (int s : order) total += s;
        long taken = 0;
        int k = 0;
        while (2 * taken <= total) {
            taken += order[n - 1 - k];  // viz: take
            k++;
        }
        int kth = order[n - k];
        long rest = taken - kth;
        int[] answer = new int[n];
        for (int i = 0; i < n; i++) {
            answer[i] = (seats[i] >= kth || 2 * (rest + seats[i]) > total) ? k : k + 1;  // viz: party
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] seats = new int[n];
        for (int i = 0; i < n; i++) seats[i] = in.nextInt();
        StringBuilder out = new StringBuilder();
        for (int size : smallestGroups(seats)) out.append(size).append(' ');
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
