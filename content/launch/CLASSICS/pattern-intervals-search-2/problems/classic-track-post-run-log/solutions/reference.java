import java.io.*;
import java.util.*;

public class Main {
    static List<String> shortLog(int[] posts) {
        List<String> log = new ArrayList<>();
        int n = posts.length, start = 0;
        for (int i = 0; i < n; i++) {
            if (i + 1 == n || posts[i + 1] != (long) posts[i] + 1) {  // viz: check
                String run = Integer.toString(posts[start]);
                if (start < i) run += ".." + posts[i];
                log.add(run);
                start = i + 1;
            }
        }
        return log;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] posts = new int[n];
        for (int i = 0; i < n; i++) posts[i] = (int) in.nextLong();
        List<String> log = shortLog(posts);
        StringBuilder out = new StringBuilder().append(log.size()).append('\n');
        for (String run : log) out.append(run).append('\n');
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
