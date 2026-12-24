import java.io.*;
import java.util.*;

public class Main {
    static long finishTime(int[] t, int[] k, int[][] sources) {
        int n = t.length;
        List<List<Integer>> waiting = new ArrayList<>();
        for (int i = 0; i < n; i++) waiting.add(new ArrayList<>());
        for (int i = 0; i < n; i++)
            for (int s : sources[i]) waiting.get(s - 1).add(i);
        int[] need = k.clone();
        PriorityQueue<long[]> heap = new PriorityQueue<>((a, b) -> Long.compare(a[0], b[0]));
        for (int i = 0; i < n; i++)
            if (need[i] == 0) heap.add(new long[] {t[i], i});
        int finished = 0;
        long last = 0;
        while (!heap.isEmpty()) {
            long[] top = heap.poll();
            int time = (int) top[0];
            int part = (int) top[1];
            finished++; last = time;  // viz: done
            for (int other : waiting.get(part))
                if (--need[other] == 0) heap.add(new long[] {time + t[other], other});
        }
        return finished == n ? last : -1;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] t = new int[n], k = new int[n];
        int[][] sources = new int[n][];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            k[i] = in.nextInt();
            sources[i] = new int[in.nextInt()];
            for (int j = 0; j < sources[i].length; j++) sources[i][j] = in.nextInt();
        }
        System.out.println(finishTime(t, k, sources));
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
