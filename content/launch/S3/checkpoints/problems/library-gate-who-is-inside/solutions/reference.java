import java.io.*;
import java.util.*;

public class Main {
    static List<String> stillInside(int n, String[] names) {
        TreeSet<String> inside = new TreeSet<>();
        for (int i = 0; i < n; i++) {
            if (inside.contains(names[i])) {
                inside.remove(names[i]);  // viz: out
            } else {
                inside.add(names[i]);  // viz: in
            }
        }
        return new ArrayList<>(inside);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        for (int i = 0; i < n; i++) names[i] = in.next();
        List<String> inside = stillInside(n, names);
        System.out.println(inside.size());
        if (!inside.isEmpty()) System.out.println(String.join(" ", inside));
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
