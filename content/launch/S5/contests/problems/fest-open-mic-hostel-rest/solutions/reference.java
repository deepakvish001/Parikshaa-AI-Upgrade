import java.io.*;
import java.util.*;

public class Main {
    // t and h have n entries, in sheet order. Return the starting minute of each act.
    static long[] stageTimes(int n, int k, int[] t, int[] h) {
        long[] start = new long[n];
        HashMap<Integer, Integer> idOf = new HashMap<>();
        int[] group = new int[n];
        for (int i = 0; i < n; i++) {
            Integer id = idOf.get(h[i]);
            if (id == null) {
                id = idOf.size();
                idOf.put(h[i], id);
            }
            group[i] = id;
        }
        List<ArrayDeque<Integer>> line = new ArrayList<>();
        for (int g = 0; g < idOf.size(); g++) line.add(new ArrayDeque<>());
        boolean[] resting = new boolean[idOf.size()];
        ArrayDeque<long[]> cooling = new ArrayDeque<>();
        PriorityQueue<Integer> ready = new PriorityQueue<>();
        long minute = 0;
        int signedUp = 0, done = 0;
        while (done < n) {
            while (signedUp < n && t[signedUp] <= minute) {
                int g = group[signedUp];
                line.get(g).add(signedUp);
                if (line.get(g).size() == 1 && !resting[g]) ready.add(signedUp);
                signedUp++;
            }
            while (!cooling.isEmpty() && cooling.peek()[0] <= minute) {
                int g = (int) cooling.poll()[1];
                resting[g] = false;
                if (!line.get(g).isEmpty()) ready.add(line.get(g).peek());
            }
            if (ready.isEmpty()) {
                long jump = Long.MAX_VALUE;
                if (signedUp < n) jump = t[signedUp];
                if (!cooling.isEmpty()) jump = Math.min(jump, cooling.peek()[0]);
                minute = jump;  // viz: jump
                continue;
            }
            int act = ready.poll();
            int g = group[act];
            line.get(g).poll();
            start[act] = minute;  // viz: play
            resting[g] = true;
            cooling.add(new long[] {minute + k + 1, g});
            minute++;
            done++;
        }
        return start;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] t = new int[n], h = new int[n];
        for (int i = 0; i < n; i++) {
            t[i] = in.nextInt();
            h[i] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (long minute : stageTimes(n, k, t, h)) out.append(minute).append(' ');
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
