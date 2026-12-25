import java.io.*;
import java.util.*;

public class Main {
    // Return a string with 'Y' or 'N' for each word.
    static String hiddenWords(String banner, String[] words) {
        int[] count = new int[26];
        for (int i = 0; i < banner.length(); i++) count[banner.charAt(i) - 'a']++;
        int[][] where = new int[26][];
        for (int c = 0; c < 26; c++) where[c] = new int[count[c]];
        int[] used = new int[26];
        for (int i = 0; i < banner.length(); i++) {
            int c = banner.charAt(i) - 'a';
            where[c][used[c]++] = i;
        }
        StringBuilder answer = new StringBuilder();
        for (String word : words) {
            int last = -1;
            char found = 'Y';
            for (int k = 0; k < word.length(); k++) {
                int[] spots = where[word.charAt(k) - 'a'];
                int at = Arrays.binarySearch(spots, last + 1);  // viz: jump
                if (at < 0) at = -at - 1;
                if (at == spots.length) {
                    found = 'N';
                    break;
                }
                last = spots[at];
            }
            answer.append(found);
        }
        return answer.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String banner = in.next();
        int q = in.nextInt();
        String[] words = new String[q];
        for (int i = 0; i < q; i++) words[i] = in.next();
        System.out.println(hiddenWords(banner, words));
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
