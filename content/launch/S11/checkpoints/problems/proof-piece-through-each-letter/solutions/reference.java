import java.io.*;
import java.util.*;

public class Main {
    // Return, for every position of s, the length of the shortest proof that covers it, or -1.
    static int[] proofLengths(String s, String t) {
        int n = s.length();
        String w = s + "{" + t;  // '{' comes right after 'z': the 27th letter
        int total = w.length(), most = 2 * total + 2;
        int[] link = new int[most], len = new int[most], ends = new int[most], prefix = new int[total];
        int[] go = new int[most * 27];
        link[0] = -1;
        int states = 1, last = 0;
        for (int i = 0; i < total; i++) {
            int ch = w.charAt(i) - 'a';
            int cur = states++;
            len[cur] = len[last] + 1;
            ends[cur] = 1;
            int p = last;
            while (p >= 0 && go[p * 27 + ch] == 0) {
                go[p * 27 + ch] = cur;
                p = link[p];
            }
            if (p >= 0) {
                int q = go[p * 27 + ch];
                if (len[p] + 1 == len[q]) {
                    link[cur] = q;
                } else {
                    int clone = states++;
                    len[clone] = len[p] + 1;
                    link[clone] = link[q];
                    System.arraycopy(go, q * 27, go, clone * 27, 27);
                    while (p >= 0 && go[p * 27 + ch] == q) {
                        go[p * 27 + ch] = clone;
                        p = link[p];
                    }
                    link[q] = clone;
                    link[cur] = clone;
                }
            }
            last = cur;
            prefix[i] = cur;
        }
        int[] count = new int[total + 2], sorted = new int[states];
        for (int v = 0; v < states; v++) count[len[v] + 1]++;
        for (int l = 1; l <= total + 1; l++) count[l] += count[l - 1];
        for (int v = 0; v < states; v++) sorted[count[len[v]]++] = v;
        for (int i = states - 1; i > 0; i--) ends[link[sorted[i]]] += ends[sorted[i]];

        int[] head = new int[n], after = new int[n], need = new int[n], later = new int[n + 1];
        Arrays.fill(head, -1);
        for (int e = 0; e < n; e++) {
            int v = prefix[e];
            if (ends[v] == 1) {
                need[e] = len[link[v]] + 1;
                int start = e - need[e] + 1;
                after[e] = head[start];
                head[start] = e;
            }
        }
        later[n] = 3 * n;
        for (int i = n - 1; i >= 0; i--) {
            later[i] = later[i + 1];
            for (int e = head[i]; e >= 0; e = after[e]) later[i] = Math.min(later[i], e);
        }
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));
        int[] answer = new int[n];
        for (int p = 0; p < n; p++) {
            for (int e = head[p]; e >= 0; e = after[e]) heap.add(new int[] {need[e], e});
            while (!heap.isEmpty() && heap.peek()[1] < p) heap.poll();
            int best = heap.isEmpty() ? 3 * n : heap.peek()[0];
            best = Math.min(best, later[p + 1] - p + 1);  // viz: stamp
            answer[p] = best <= n ? best : -1;
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        String t = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : proofLengths(s, t)) out.append(x).append(' ');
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
