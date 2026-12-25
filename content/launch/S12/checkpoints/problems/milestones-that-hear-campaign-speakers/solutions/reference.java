import java.io.*;
import java.util.*;

public class Main {
    // speakers holds {x, y, r}. Return the number of milestones 0..length that hear one.
    static long heardPosts(long length, long[][] speakers) {
        List<long[]> spans = new ArrayList<>();
        for (long[] s : speakers) {
            long room = s[2] * s[2] - s[1] * s[1];
            if (room < 0) continue;
            long half = (long) Math.sqrt((double) room);
            while (half * half > room) half--;
            while ((half + 1) * (half + 1) <= room) half++;
            long low = Math.max(0, s[0] - half), high = Math.min(length, s[0] + half);
            if (low <= high) spans.add(new long[] {low, high});
        }
        spans.sort((a, b) -> Long.compare(a[0], b[0]));
        long total = 0, done = -1;
        for (long[] span : spans) {
            long low = span[0], high = span[1];
            if (high > done) {
                total += high - Math.max(low - 1, done);  // viz: add
                done = high;
            }
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        long length = in.nextLong();
        long[][] speakers = new long[n][];
        for (int i = 0; i < n; i++) speakers[i] = new long[] {in.nextLong(), in.nextLong(), in.nextLong()};
        System.out.println(heardPosts(length, speakers));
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
