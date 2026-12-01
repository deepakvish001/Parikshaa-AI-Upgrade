import java.io.*;
import java.util.*;

// Mistake: counts the total need of every headline word, then reports the first short word in a
// TreeMap, that is the alphabetically first one, not the first one in headline order.
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        HashMap<String, Integer> have = new HashMap<>();
        for (int i = 0; i < n; i++) have.merge(in.next(), 1, Integer::sum);
        int m = in.nextInt();
        TreeMap<String, Integer> need = new TreeMap<>();
        for (int j = 0; j < m; j++) need.merge(in.next(), 1, Integer::sum);
        for (Map.Entry<String, Integer> e : need.entrySet()) {
            if (e.getValue() > have.getOrDefault(e.getKey(), 0)) {
                System.out.println("NO " + e.getKey());
                return;
            }
        }
        System.out.println("YES");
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

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
