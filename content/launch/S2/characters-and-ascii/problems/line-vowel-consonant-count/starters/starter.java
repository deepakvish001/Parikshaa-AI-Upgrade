import java.io.*;
import java.util.*;

public class Main {
    // Return true if c is a, e, i, o or u, small or capital.
    static boolean isVowel(char c) {
        // TODO: your code here
        return false;
    }

    // Return how many characters of s are vowels.
    static int countVowels(String s) {
        // TODO: your code here
        return 0;
    }

    // Return how many characters of s are letters but not vowels.
    static int countConsonants(String s) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        String s = in.nextLine();
        System.out.println(countVowels(s) + " " + countConsonants(s));
    }
}

// Reads one whole line fast, spaces included. You only call in.nextLine().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

    String nextLine() throws IOException {
        String line = br.readLine();
        return line == null ? "" : line;
    }
}
