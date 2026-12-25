import java.io.*;
import java.util.*;

public class Main {
    // start[i], end[i] are request i. Return 1 (accepted) or 0 for each request.
    static int[] acceptBookings(int[] start, int[] end) {
        List<int[]> taken = new ArrayList<>();
        List<int[]> twice = new ArrayList<>();
        int[] answer = new int[start.length];
        for (int i = 0; i < start.length; i++) {
            int s = start[i], e = end[i];  // viz: ask
            boolean fine = true;
            for (int[] t : twice) {
                if (s < t[1] && t[0] < e) {
                    fine = false;
                    break;
                }
            }
            if (fine) {
                for (int[] t : taken) {
                    if (s < t[1] && t[0] < e) twice.add(new int[] {Math.max(s, t[0]), Math.min(e, t[1])});
                }
                taken.add(new int[] {s, e});
            }
            answer[i] = fine ? 1 : 0;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] start = new int[n];
        int[] end = new int[n];
        for (int i = 0; i < n; i++) {
            start[i] = in.nextInt();
            end[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int flag : acceptBookings(start, end)) out.append(flag == 1 ? "YES" : "NO").append('\n');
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
