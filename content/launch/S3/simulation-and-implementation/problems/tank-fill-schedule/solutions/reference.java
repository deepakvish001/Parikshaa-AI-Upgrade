import java.io.*;
import java.util.*;

public class Main {
    static long cap, level, spilled;

    // Rule 2: water above the capacity spills and is added to the total.
    static void pourIn(long v) {
        level += v;
        if (level > cap) {
            spilled += level - cap;
            level = cap;
        }
    }

    // Rule 3: the tank cannot go below 0.
    static void drawOut(long v) {
        level -= v;
        if (level < 0) level = 0;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        StringTokenizer st = new StringTokenizer(br.readLine());
        int n = Integer.parseInt(st.nextToken());
        cap = Long.parseLong(st.nextToken());
        level = Long.parseLong(st.nextToken());
        long[] t = new long[n], v = new long[n];
        boolean[] in = new boolean[n];
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) {
            st = new StringTokenizer(br.readLine());
            t[i] = Long.parseLong(st.nextToken());
            in[i] = st.nextToken().equals("IN");
            v[i] = Long.parseLong(st.nextToken());
            order[i] = i;
        }
        // Rule 1: by time, ties by log order. Arrays.sort on objects is stable,
        // and the index tie-break says it out loud anyway.
        Arrays.sort(order, (a, b) -> t[a] != t[b] ? Long.compare(t[a], t[b]) : Integer.compare(a, b));
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < n; k++) {
            int e = order[k];
            if (in[e]) pourIn(v[e]); else drawOut(v[e]);
            out.append(level).append('\n');                                    // viz: event
        }
        out.append(spilled).append('\n');                                      // viz: total
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
