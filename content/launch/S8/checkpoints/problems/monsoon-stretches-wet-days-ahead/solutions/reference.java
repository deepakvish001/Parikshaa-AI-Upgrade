import java.io.*;
import java.util.*;

public class Main {
    static long wetStretches(String diary) {
        int n = diary.length();
        int[] seen = new int[2 * n + 1];
        int total = n;
        seen[total] = 1;
        long below = 0, answer = 0;
        for (int i = 0; i < n; i++) {
            if (diary.charAt(i) == 'R') {
                below += seen[total];
                total++;
            } else {
                total--;
                below -= seen[total];
            }
            answer += below;  // viz: day
            seen[total]++;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        in.nextInt();
        System.out.println(wetStretches(in.next()));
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
