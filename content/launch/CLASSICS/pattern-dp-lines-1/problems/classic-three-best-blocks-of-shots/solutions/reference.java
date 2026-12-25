import java.io.*;
import java.util.*;

public class Main {
    // Return the three first shots, numbered from 1.
    static int[] bestThreeBlocks(int[] scores, int k) {
        int n = scores.length;
        int blocks = n - k + 1;
        long[] window = new long[blocks];
        long running = 0;
        for (int i = 0; i < k; i++) running += scores[i];
        window[0] = running;
        for (int i = 1; i < blocks; i++) {
            running += scores[i + k - 1] - scores[i - 1];
            window[i] = running;
        }
        int[] left = new int[blocks];
        int[] right = new int[blocks];
        for (int i = 1; i < blocks; i++) left[i] = window[i] > window[left[i - 1]] ? i : left[i - 1];
        right[blocks - 1] = blocks - 1;
        for (int i = blocks - 2; i >= 0; i--) right[i] = window[i] >= window[right[i + 1]] ? i : right[i + 1];
        long best = 0;
        int[] answer = {1, 1, 1};
        for (int mid = k; mid < blocks - k; mid++) {
            int first = left[mid - k];
            int last = right[mid + k];
            long total = window[first] + window[mid] + window[last];  // viz: middle
            if (total > best) {
                best = total;
                answer = new int[] {first + 1, mid + 1, last + 1};
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int k = in.nextInt();
        int[] scores = new int[n];
        for (int i = 0; i < n; i++) scores[i] = in.nextInt();
        int[] answer = bestThreeBlocks(scores, k);
        System.out.println(answer[0] + " " + answer[1] + " " + answer[2]);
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
