import java.io.*;
import java.util.*;

public class Main {
    // Return one count for each path.
    static int[] newFolders(String[] paths) {
        HashSet<String> made = new HashSet<>();
        int[] out = new int[paths.length];
        for (int k = 0; k < paths.length; k++) {
            String path = paths[k];
            for (int i = 0; i <= path.length(); i++) {
                if (i == path.length() || path.charAt(i) == '/') {
                    if (made.add(path.substring(0, i))) out[k]++;  // viz: create
                }
            }
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] paths = new String[n];
        for (int i = 0; i < n; i++) paths[i] = in.next();
        StringBuilder sb = new StringBuilder();
        for (int x : newFolders(paths)) sb.append(x).append(' ');
        System.out.println(sb.toString().trim());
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
