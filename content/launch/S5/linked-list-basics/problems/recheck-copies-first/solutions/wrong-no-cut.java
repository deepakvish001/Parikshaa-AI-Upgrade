import java.io.*;
import java.util.*;

public class Main {
    static class Copy {
        int id, marks;
        Copy next;
        Copy(int id, int marks) { this.id = id; this.marks = marks; }
    }

    static Copy partitionCopies(Copy head, int x) {
        Copy lowDummy = new Copy(0, 0), highDummy = new Copy(0, 0);
        Copy lowTail = lowDummy, highTail = highDummy;
        for (Copy cur = head; cur != null; cur = cur.next) {
            if (cur.marks < x) {
                lowTail.next = cur;
                lowTail = cur;
            } else {
                highTail.next = cur;
                highTail = cur;
            }
        }
        // BUG: highTail.next is never set to null. If a "below x" copy came after the last
        // other copy, highTail still points back to it and the joined pile is a loop.
        lowTail.next = highDummy.next;
        return lowDummy.next;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int n = in.nextInt(), h = in.nextInt(), x = in.nextInt();
            Copy[] copy = new Copy[n + 1];
            for (int i = 1; i <= n; i++) copy[i] = new Copy(i, in.nextInt());
            for (int i = 1; i <= n; i++) {
                int j = in.nextInt();
                copy[i].next = j == 0 ? null : copy[j];
            }
            Copy head = partitionCopies(copy[h], x);
            for (Copy cur = head; cur != null; cur = cur.next) {
                out.append(cur.id).append(cur.next != null ? ' ' : '\n');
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
