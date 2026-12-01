import java.io.*;
import java.util.*;

public class Main {
    static boolean isVowel(char c) {
        return "aeiouAEIOU".indexOf(c) >= 0;
    }

    static long removed;

    // Keep every character that is not a vowel, in order, and count the vowels.
    static String removeVowels(String tweet) {
        StringBuilder kept = new StringBuilder();
        removed = 0;
        for (int i = 0; i < tweet.length(); i++) {
            char c = tweet.charAt(i);
            if (isVowel(c)) {
                removed++;  // viz: drop
            } else {
                kept.append(c);  // viz: keep
            }
        }
        return kept.toString();
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String tweet = in.nextLine();
        String shortTweet = removeVowels(tweet);
        StringBuilder out = new StringBuilder();
        out.append(shortTweet).append('\n').append(removed).append('\n');
        System.out.print(out);
    }
}

// Reads input fast. Make one with In in = new In(); then call in.next(), in.nextInt() or in.nextLong()
// for words and numbers, or in.nextLine() for one whole line.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    String nextLine() throws IOException {
        st = null;
        return br.readLine();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
