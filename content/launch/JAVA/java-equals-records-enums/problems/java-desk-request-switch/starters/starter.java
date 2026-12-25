import java.io.*;
import java.util.*;

enum Request { ISSUE, RETURN, RENEW, LOST }

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int limit = in.nextInt();
        int q = in.nextInt();
        int[] held = new int[m + 1];
        long total = 0;
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            Request request = Request.valueOf(in.next());
            int who = in.nextInt();
            int[] result = Desk.apply(request, held[who], limit);
            if (result == null) {
                out.append("NO\n");
                continue;
            }
            held[who] = result[0];
            total += result[1];
            out.append(result[0]).append(' ').append(result[1]).append('\n');
        }
        out.append(total).append('\n');
        System.out.print(out);
    }
}

class Desk {
    static int[] apply(Request request, int held, int limit) {
        // TODO: your code here
        return null;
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
