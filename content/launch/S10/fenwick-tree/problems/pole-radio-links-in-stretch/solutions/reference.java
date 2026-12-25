import java.io.*;
import java.util.*;

public class Main {
    // height[0..n-1] are poles 1..n. asks[k] = {l, r}. Return the answers.
    static int[] linksInside(int n, int[] height, int[][] asks) {
        int[] head = new int[n + 1], next = new int[asks.length];
        Arrays.fill(head, -1);
        for (int k = 0; k < asks.length; k++) {
            next[k] = head[asks[k][1]];
            head[asks[k][1]] = k;
        }
        int[] tree = new int[n + 1], answer = new int[asks.length], stack = new int[n], partners = new int[n + 1];
        int top = 0, total = 0;
        for (int r = 1; r <= n; r++) {
            int h = height[r - 1], count = 0;
            while (top > 0 && height[stack[top - 1] - 1] < h) partners[count++] = stack[--top];
            if (top > 0) {
                partners[count++] = stack[top - 1];
                if (height[stack[top - 1] - 1] == h) top--;
            }
            stack[top++] = r;
            for (int c = 0; c < count; c++) {
                total++;  // viz: link
                for (int i = partners[c]; i <= n; i += i & -i) tree[i]++;
            }
            for (int k = head[r]; k >= 0; k = next[k]) {
                int before = 0;
                for (int j = asks[k][0] - 1; j > 0; j &= j - 1) before += tree[j];
                answer[k] = total - before;
            }
        }
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] height = new int[n];
        for (int i = 0; i < n; i++) height[i] = in.nextInt();
        int[][] asks = new int[q][2];
        for (int[] a : asks) {
            a[0] = in.nextInt();
            a[1] = in.nextInt();
        }
        StringBuilder out = new StringBuilder();
        for (int x : linksInside(n, height, asks)) out.append(x).append(' ');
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
