import java.io.*;
import java.util.*;

public class Main {
    // Return the smallest total length of two blocks of sum t with no common parcel, or -1.
    static int twoBags(int[] w, int t) {
        int n = w.length;
        int none = n + 1;
        int[] best = new int[n];
        int left = 0, total = 0, answer = none * 2, shortest = none;
        for (int right = 0; right < n; right++) {
            total += w[right];
            while (total > t) total -= w[left++];
            if (total == t) {
                int length = right - left + 1;
                if (left > 0) answer = Math.min(answer, length + best[left - 1]);
                shortest = Math.min(shortest, length);
            }
            best[right] = shortest;  // viz: place
        }
        return answer <= n ? answer : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int t = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        System.out.println(twoBags(w, t));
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
