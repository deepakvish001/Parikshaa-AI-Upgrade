import java.io.*;
import java.util.*;

public class Main {
    static class Slip {
        Integer token;  // a boxed Integer, as in a List<Integer> or a generic node
        Slip next;
        Slip(Integer token) { this.token = token; }
    }

    static int removeDuplicates(Slip head) {
        int removed = 0;
        Slip cur = head;
        while (cur.next != null) {
            // BUG: == compares the two Integer objects, not their values. Java caches only
            // -128..127, so two slips with token 2045 are two different objects and never "equal".
            if (cur.next.token == cur.token) {
                cur.next = cur.next.next;
                removed++;
            } else {
                cur = cur.next;
            }
        }
        return removed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), h = in.nextInt();
            Slip[] slip = new Slip[n + 1];
            for (int i = 1; i <= n; i++) slip[i] = new Slip(in.nextInt());
            for (int i = 1; i <= n; i++) {
                int j = in.nextInt();
                slip[i].next = j == 0 ? null : slip[j];
            }
            int removed = removeDuplicates(slip[h]);
            out.append(removed).append('\n');
            for (Slip cur = slip[h]; cur != null; cur = cur.next) {
                out.append(cur.token).append(cur.next != null ? ' ' : '\n');
            }
        }
        System.out.print(out);
    }
}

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
