import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br;
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    // Bug: the ranking compares 2 Integer objects with ==. That compares references, and Java
    // shares objects only for -128..127. For 2 equal points like 500, == is false, the
    // comparator returns 500 - 500 = 0, and the alphabetical tie-break never runs.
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
            Integer s = dict.get(next());
            sb.append(s == null ? "unknown" : String.valueOf(s)).append('\n');
        }
        List<String> words = new ArrayList<>(dict.keySet());
        words.sort((a, b) -> {
            Integer sa = dict.get(a), sb2 = dict.get(b);
            if (sa == sb2) return a.compareTo(b);
            return sb2 - sa;
        });
        sb.append(dict.size());
        for (int i = 0; i < k; i++) sb.append(' ').append(words.get(i));
        System.out.println(sb);
    }
}
