import java.io.*;
import java.util.*;

public class Main {
    // Bug (a tempting wrong greedy): each box runs from its first letter to the last place
    // where that FIRST letter appears, and never grows for the other letters inside it.
    // On "abab" the box "aba" ends while a "b" is still to come.
    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String s = in.next();
        int[] last = new int[26];
        for (int i = 0; i < n; i++) last[s.charAt(i) - 'a'] = i;
        List<Integer> sizes = new ArrayList<>();
        int start = 0;
        while (start < n) {
            int stop = last[s.charAt(start) - 'a'];
            sizes.add(stop - start + 1);
            start = stop + 1;
        }
        StringBuilder out = new StringBuilder();
        out.append(sizes.size()).append('\n');
        for (int k = 0; k < sizes.size(); k++) {
            if (k > 0) out.append(' ');
            out.append(sizes.get(k));
        }
        System.out.println(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }
}
