import java.io.*;
import java.util.*;

public class Main {
    // visits[i] = {in, out}. Return {largest number inside, first such minute}.
    static int[] fullest(int[][] visits) {
        int n = visits.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) {
            starts[i] = visits[i][0];
            ends[i] = visits[i][1];
        }
        Arrays.sort(starts);
        Arrays.sort(ends);
        int inside = 0, best = 0, when = 0, left = 0;
        for (int minute : starts) {
            while (left < n && ends[left] <= minute) {
                left++;
                inside--;
            }
            inside++;
            if (inside > best) {  // viz: event
                best = inside;
                when = minute;
            }
        }
        return new int[] {best, when};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] visits = new int[n][2];
        for (int i = 0; i < n; i++) {
            visits[i][0] = in.nextInt();
            visits[i][1] = in.nextInt();
        }
        int[] answer = fullest(visits);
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
