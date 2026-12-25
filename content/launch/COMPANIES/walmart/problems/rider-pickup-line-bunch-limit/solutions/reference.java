import java.io.*;
import java.util.*;

public class Main {
    // An event 0 serves; g > 0 is a rider of app g. Return the answers of the serves.
    static List<Integer> serveOrder(int c, int[] events) {
        List<ArrayDeque<Integer>> bunches = new ArrayList<>();
        int[] newest = new int[100001];
        List<Integer> out = new ArrayList<>();
        int front = 0;
        int rider = 0;
        for (int g : events) {
            if (g == 0) {
                if (front == bunches.size()) {
                    out.add(-1);
                    continue;
                }
                out.add(bunches.get(front).pollFirst());  // viz: serve
                if (bunches.get(front).isEmpty()) front++;
                continue;
            }
            rider++;
            ArrayDeque<Integer> b = newest[g] > 0 ? bunches.get(newest[g] - 1) : null;
            if (b != null && !b.isEmpty() && b.size() < c) {
                b.addLast(rider);  // viz: join
            } else {
                ArrayDeque<Integer> fresh = new ArrayDeque<>(2);
                fresh.add(rider);
                bunches.add(fresh);  // viz: start
                newest[g] = bunches.size();
            }
        }
        return out;
    }
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        int c = in.nextInt();
        int[] events = new int[q];
        for (int i = 0; i < q; i++) events[i] = in.nextInt();
        StringBuilder text = new StringBuilder();
        for (int x : serveOrder(c, events)) {
            if (text.length() > 0) text.append(' ');
            text.append(x);
        }
        System.out.println(text);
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
