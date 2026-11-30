import java.io.*;
import java.util.*;

public class Main {
    // The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    static List<Integer> valuesSeenK(int[] a, int k) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];
        for (int x : a) {
            cnt[x]++;  // viz: count
        }
        // Walk the boxes from small to large, so the answer comes out in increasing order.
        List<Integer> found = new ArrayList<>();
        for (int v = 0; v <= top; v++) {
            if (cnt[v] == k) {
                found.add(v);  // viz: hit
            }
        }
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        List<Integer> found = valuesSeenK(a, k);
        StringBuilder sb = new StringBuilder();
        if (found.isEmpty()) {
            sb.append("NONE");
        } else {
            for (int i = 0; i < found.size(); i++) {
                if (i > 0) sb.append(' ');
                sb.append(found.get(i));
            }
        }
        System.out.println(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
