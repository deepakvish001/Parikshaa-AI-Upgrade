import java.io.*;
import java.util.*;

public class Main {
    static int[] serveMinutes(int[] a, int[] h) {
        int n = a.length;
        List<ArrayDeque<Integer>> lines = new ArrayList<>();
        for (int g = 0; g <= n; g++) lines.add(new ArrayDeque<>(2));
        int[] plates = new int[n + 1];
        int[] answer = new int[n];
        PriorityQueue<Long> heap = new PriorityQueue<>();
        int t = 0, i = 0;
        while (i < n || !heap.isEmpty()) {
            if (heap.isEmpty()) t = Math.max(t, a[i]);
            while (i < n && a[i] <= t) {
                int g = h[i];
                lines.get(g).add(i);
                if (lines.get(g).size() == 1) heap.add(plates[g] * 100000L + i);
                i++;
            }
            int s = (int) (heap.poll() % 100000);
            int g = h[s];
            lines.get(g).poll();
            answer[s] = t;  // viz: plate
            plates[g]++;
            if (!lines.get(g).isEmpty()) heap.add(plates[g] * 100000L + lines.get(g).peek());
            t++;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] a = new int[n], h = new int[n];
        for (int i = 0; i < n; i++) {
            a[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : serveMinutes(a, h)) out.append(x).append(' ');
        System.out.println(out.toString().trim());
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
