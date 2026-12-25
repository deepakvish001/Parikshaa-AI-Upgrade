import java.io.*;
import java.util.*;

public class Main {
    static long samePairs(long[] keys) {
        Arrays.sort(keys);
        long pairs = 0, run = 0;
        for (int i = 0; i < keys.length; i++) {
            run = (i > 0 && keys[i] == keys[i - 1]) ? run + 1 : 0;
            pairs += run;
        }
        return pairs;
    }

    static long countPairs(int[][] boxes) {
        final long B = 100001;
        int n = boxes.length;
        long[] one = new long[3 * n], two = new long[3 * n], three = new long[n];
        for (int i = 0; i < n; i++) {
            int[] box = boxes[i].clone();
            Arrays.sort(box);
            long a = box[0], b = box[1], c = box[2];
            one[3 * i] = a;
            one[3 * i + 1] = b;
            one[3 * i + 2] = c;
            two[3 * i] = a * B + b;
            two[3 * i + 1] = a * B + c;
            two[3 * i + 2] = b * B + c;
            three[i] = (a * B + b) * B + c;  // viz: box
        }
        return samePairs(one) - 2 * samePairs(two) + 3 * samePairs(three);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] boxes = new int[n][3];
        for (int[] box : boxes)
            for (int j = 0; j < 3; j++) box[j] = in.nextInt();
        System.out.println(countPairs(boxes));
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
