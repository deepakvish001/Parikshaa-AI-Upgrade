import java.io.*;
import java.util.*;

public class Main {
    // Turn a capital letter into its small letter first, then compare with the five vowels.
    static boolean isVowel(char c) {
        if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }

    static boolean isLetter(char c) {
        return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
    }

    static int countVowels(String s) {
        int vowels = 0;
        for (int i = 0; i < s.length(); i++) {
            if (isVowel(s.charAt(i))) {
                vowels++;  // viz: vowel
            }
        }
        return vowels;
    }

    static int countConsonants(String s) {
        int consonants = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (isLetter(c) && !isVowel(c)) {
                consonants++;  // viz: consonant
            }
        }
        return consonants;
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
