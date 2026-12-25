import java.io.*;
import java.util.*;

public class Main {
    // names are in the order the students come. Return one number for each.
    static int[] lettersTyped(String[] names) {
        int total = 1;
        for (String s : names) total += s.length();
        int[] child = new int[total * 26];
        int[] pass = new int[total];
        int used = 1;
        for (String name : names) {
            int node = 0;
            for (int i = 0; i < name.length(); i++) {
                int at = node * 26 + name.charAt(i) - 'a';
                if (child[at] == 0) child[at] = used++;
                node = child[at];
                pass[node]++;
            }
        }
        int[] typed = new int[names.length];
        for (int k = 0; k < names.length; k++) {
            String name = names[k];
            int node = 0, stop = 0;
            for (int i = 0; i < name.length(); i++) {
                node = child[node * 26 + name.charAt(i) - 'a'];
                pass[node]--;
                if (stop == 0 && pass[node] == 0) stop = i + 1;
            }
            typed[k] = stop > 0 ? stop : name.length();  // viz: serve
        }
        return typed;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] names = new String[n];
        for (int i = 0; i < n; i++) names[i] = in.next();
        StringBuilder out = new StringBuilder();
        for (int x : lettersTyped(names)) out.append(x).append(' ');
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
