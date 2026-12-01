import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: int s = dict.get(w). For a missing word get returns null, and unboxing null to int
    // throws NullPointerException before the "unknown" test is ever reached.
    public static void main(String[] args) throws IOException {
        br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(next());
        int q = Integer.parseInt(next());
        int k = Integer.parseInt(next());
        HashMap<String, Integer> dict = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String w = next();
            dict.put(w, Integer.parseInt(next()));
        }
        StringBuilder sb = new StringBuilder();
        for (int j = 0; j < q; j++) {
            String w = next();
            int s = dict.get(w);
            if (!dict.containsKey(w)) sb.append("unknown\n");
            else sb.append(s).append('\n');
        }
        String[] words = dict.keySet().toArray(new String[0]);
        Arrays.sort(words, (a, b) -> {
            int sa = dict.get(a), sb2 = dict.get(b);
            if (sa != sb2) return Integer.compare(sb2, sa);
            return a.compareTo(b);
        });
        sb.append(dict.size());
        for (int i = 0; i < k; i++) sb.append(' ').append(words[i]);
        System.out.println(sb);
    }
}
