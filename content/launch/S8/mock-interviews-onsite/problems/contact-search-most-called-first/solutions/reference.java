import java.io.*;
import java.util.*;

public class Main {
    // kinds[i] is 'C' or 'F' with words[i]. Return the suggestions of the F events.
    static List<String> contactSearch(char[] kinds, String[] words) {
        Map<String, Integer> calls = new HashMap<>();
        Map<String, String> best = new HashMap<>();
        List<String> out = new ArrayList<>();
        for (int e = 0; e < kinds.length; e++) {
            String word = words[e];
            if (kinds[e] == 'C') {
                int c = calls.merge(word, 1, Integer::sum);
                for (int i = 1; i <= word.length(); i++) {
                    String prefix = word.substring(0, i);
                    String old = best.get(prefix);
                    if (old == null || c > calls.get(old) || (c == calls.get(old) && word.compareTo(old) < 0))
                        best.put(prefix, word);
                }
            } else {
                out.add(best.getOrDefault(word, "-"));
            }  // viz: event
        }
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        char[] kinds = new char[q];
        String[] words = new String[q];
        for (int i = 0; i < q; i++) {
            kinds[i] = in.next().charAt(0);
            words[i] = in.next();
        }
        System.out.println(String.join(" ", contactSearch(kinds, words)));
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
