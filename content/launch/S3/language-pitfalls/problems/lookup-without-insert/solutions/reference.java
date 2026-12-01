import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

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
            // get returns null for a missing word: keep it as Integer and test for null
            // before it is ever unboxed to int.
            Integer s = dict.get(w);
            if (s == null) {
                sb.append("unknown\n");                                        // viz: unknown
            } else {
                sb.append(s.intValue()).append('\n');                          // viz: ask
            }
        }
        String[] words = dict.keySet().toArray(new String[0]);
        // Compare the points as int values: Integer.compare on unboxed ints, never == on Integer.
        Arrays.sort(words, (a, b) -> {                                         // viz: rank
            int sa = dict.get(a), sb2 = dict.get(b);
            if (sa != sb2) return Integer.compare(sb2, sa);
            return a.compareTo(b);
        });
        sb.append(dict.size());
        for (int i = 0; i < k; i++) sb.append(' ').append(words[i]);
        sb.append('\n');
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out), 1 << 16));
        out.print(sb);
        out.flush();
    }
}
