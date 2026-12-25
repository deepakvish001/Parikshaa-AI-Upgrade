import java.io.*;
import java.util.*;

public class Main {
    static final String[] KEYS = {"", "", "abc", "def", "ghi", "jkl", "mno", "pqrs", "tuv", "wxyz"};

    static void spell(String digits, int i, char[] word, List<String> words) {
        if (i == digits.length()) {
            words.add(new String(word));  // viz: save
            return;
        }
        for (char letter : KEYS[digits.charAt(i) - '0'].toCharArray()) {
            word[i] = letter;
            spell(digits, i + 1, word, words);
        }
    }

    // digits holds keys 2 to 9. Return all words in dictionary order.
    static List<String> keypadWords(String digits) {
        List<String> words = new ArrayList<>();
        spell(digits, 0, new char[digits.length()], words);
        return words;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String digits = in.next();
        System.out.println(String.join("\n", keypadWords(digits)));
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
