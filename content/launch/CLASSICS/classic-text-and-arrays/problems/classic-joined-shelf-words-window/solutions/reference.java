import java.io.*;
import java.util.*;

public class Main {
    // Return the 1-based starts where all codes appear joined in some order.
    static List<Integer> joinedStarts(String strip, String[] code) {
        HashMap<String, Integer> need = new HashMap<>();
        for (String w : code) need.merge(w, 1, Integer::sum);
        int k = code.length, L = code[0].length(), n = strip.length();
        List<Integer> found = new ArrayList<>();
        for (int offset = 0; offset < L; offset++) {
            HashMap<String, Integer> have = new HashMap<>();
            int left = offset, inside = 0;
            for (int i = offset; i + L <= n; i += L) {
                String w = strip.substring(i, i + L);
                if (!need.containsKey(w)) {
                    have.clear();
                    inside = 0;
                    left = i + L;
                } else {
                    have.merge(w, 1, Integer::sum);
                    inside++;
                    while (have.get(w) > need.get(w)) {
                        have.merge(strip.substring(left, left + L), -1, Integer::sum);
                        left += L;
                        inside--;
                    }
                    if (inside == k) found.add(left + 1);
                }
                int held = inside;  // viz: piece
            }
        }
        Collections.sort(found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.next();
        int k = in.nextInt();
        int L = in.nextInt();
        String[] code = new String[k];
        for (int i = 0; i < k; i++) code[i] = in.next();
        List<Integer> found = joinedStarts(s, code);
        StringBuilder sb = new StringBuilder();
        sb.append(found.size()).append('\n');
        for (int i = 0; i < found.size(); i++) sb.append(found.get(i)).append(i + 1 < found.size() ? " " : "\n");
        System.out.print(sb);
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
