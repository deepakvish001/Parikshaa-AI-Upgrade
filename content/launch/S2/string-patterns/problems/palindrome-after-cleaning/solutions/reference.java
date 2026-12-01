import java.io.*;
import java.util.*;

public class Main {
    // A letter of either case or a digit counts; spaces and punctuation do not.
    static boolean isAlnum(char ch) {
        return (ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9');
    }

    // A capital moves down by the same gap as 'A' to 'a'; anything else stays.
    static char toLower(char ch) {
        if (ch >= 'A' && ch <= 'Z') return (char) (ch - 'A' + 'a');
        return ch;
    }

    // Two pointers: i from the left, j from the right. A side that stands on a character
    // we ignore moves on alone. When both stand on letters or digits, compare them as small
    // letters; a mismatch means NO, a match moves both inwards. No cleaned copy is built.
    static boolean isCleanPalindrome(String line) {
        int i = 0;
        int j = line.length() - 1;
        while (i < j) {
            if (!isAlnum(line.charAt(i))) {
                i++;
            } else if (!isAlnum(line.charAt(j))) {
                j--;
            } else {
                char a = toLower(line.charAt(i));
                char b = toLower(line.charAt(j));
                if (a != b) {  // viz: compare
                    return false;
                }
                i++;
                j--;
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = Integer.parseInt(in.nextLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String line = in.nextLine();
            String answer = isCleanPalindrome(line) ? "YES" : "NO";
            out.append(answer).append('\n');  // viz: print
        }
        System.out.print(out);
    }
}

// Reads input fast. Here you only call in.nextLine(), which returns one whole line.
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
