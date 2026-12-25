import java.io.*;
import java.util.*;

public class Main {
    static void fill(StringBuilder half, int size, int[] left, String middle, List<String> found) {
        if (half.length() == size) {
            String word = half.toString();
            found.add(word + middle + new StringBuilder(word).reverse());
            return;
        }
        for (int c = 0; c < 26; c++) {
            if (left[c] == 0) continue;
            left[c]--;
            half.append((char) ('a' + c));  // viz: put
            fill(half, size, left, middle, found);
            half.setLength(half.length() - 1);
            left[c]++;
        }
    }

    // Return every different palindrome that uses all letters of s.
    static List<String> listPalindromes(String s) {
        int[] left = new int[26];
        for (char ch : s.toCharArray()) left[ch - 'a']++;
        String middle = "";
        int odd = 0;
        for (int c = 0; c < 26; c++) {
            if (left[c] % 2 == 1) {
                odd++;
                middle = String.valueOf((char) ('a' + c));
            }
            left[c] /= 2;
        }
        List<String> found = new ArrayList<>();
        if (odd > 1) return found;
        fill(new StringBuilder(), s.length() / 2, left, middle, found);
        return found;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        List<String> found = listPalindromes(in.next());
        StringBuilder out = new StringBuilder();
        if (found.isEmpty()) out.append("none\n");
        for (String word : found) out.append(word).append('\n');
        System.out.print(out);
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
