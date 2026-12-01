import java.io.*;
import java.util.*;

public class Main {
    // Bug: lowers the count of the song that leaves, but never removes its key when the count
    // reaches 0. cnt.size() then also counts songs that already left the window, so it is too big.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), k = in.nextInt(), d = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        HashMap<Integer, Integer> cnt = new HashMap<>();
        long good = 0;
        for (int i = 0; i < n; i++) {
            cnt.merge(a[i], 1, Integer::sum);
            if (i >= k) cnt.put(a[i - k], cnt.get(a[i - k]) - 1);
            if (i >= k - 1 && cnt.size() == d) good++;
        }
        System.out.println(good);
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
}
