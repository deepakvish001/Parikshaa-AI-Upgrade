import java.io.*;
import java.util.*;

public class Main {
    static final class Group {
        final List<Integer> parts = new ArrayList<>();  // a letter is stored as minus its code
        long size = 0;
        long repeat = 1;
    }

    // Returns the k-th letter of the expanded code, or '-'.
    static char kthBook(String code, long k) {
        var groups = new ArrayList<Group>();
        groups.add(new Group());
        var open = new ArrayDeque<Integer>();
        open.push(0);
        long number = 0;
        for (char ch : code.toCharArray()) {
            if (ch >= '0' && ch <= '9') {
                number = number * 10 + (ch - '0');
            } else if (ch == '(') {
                var fresh = new Group();
                fresh.repeat = number;
                groups.add(fresh);
                open.push(groups.size() - 1);
                number = 0;
            } else if (ch == ')') {
                int done = open.pop();
                var outer = groups.get(open.peek());
                outer.parts.add(done);
                outer.size += groups.get(done).repeat * groups.get(done).size;  // viz: close
            } else {
                var outer = groups.get(open.peek());
                outer.parts.add(-ch);
                outer.size += 1;
            }
        }
        if (k > groups.get(0).size) return '-';
        long left = k - 1;
        int group = 0, at = 0;
        while (true) {
            int part = groups.get(group).parts.get(at);
            long length = part < 0 ? 1 : groups.get(part).repeat * groups.get(part).size;
            if (left >= length) {
                left -= length;  // viz: skip
                at++;
            } else if (part < 0) {
                return (char) (-part);
            } else {
                left %= groups.get(part).size;  // viz: enter
                group = part;
                at = 0;
            }
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String code = in.next();
        long k = in.nextLong();
        System.out.println(kthBook(code, k));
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
