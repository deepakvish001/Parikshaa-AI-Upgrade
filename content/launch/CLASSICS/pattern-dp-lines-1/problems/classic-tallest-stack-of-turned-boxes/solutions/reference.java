import java.io.*;
import java.util.*;

public class Main {
    // boxes[i] holds the three sides of carton i. Return the greatest height.
    static long tallestStack(int[][] boxes) {
        for (int[] box : boxes) Arrays.sort(box);
        Arrays.sort(boxes, (p, q) -> p[0] != q[0] ? q[0] - p[0] : p[1] != q[1] ? q[1] - p[1] : q[2] - p[2]);
        long[] best = new long[boxes.length];
        long answer = 0;
        for (int i = 0; i < boxes.length; i++) {
            long top = 0;
            for (int j = 0; j < i; j++)
                if (boxes[j][1] >= boxes[i][1] && boxes[j][2] >= boxes[i][2] && best[j] > top) top = best[j];
            best[i] = top + boxes[i][2];  // viz: place
            answer = Math.max(answer, best[i]);
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] boxes = new int[n][3];
        for (int[] box : boxes)
            for (int k = 0; k < 3; k++) box[k] = in.nextInt();
        System.out.println(tallestStack(boxes));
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
