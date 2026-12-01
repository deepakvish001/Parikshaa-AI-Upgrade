import java.io.*;
import java.util.*;

public class Main {
    static boolean isVowel(char c) {
        if (c >= 'A' && c <= 'Z') c = (char) (c - 'A' + 'a');
        return c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u';
    }

    static boolean isLetter(char c) {
        return (c >= 'a' && c <= 'z') || (c >= 'A' && c <= 'Z');
    }

    // Wrong: reads the text with next(), which stops at the first space,
    // so only the first word is counted.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        String s = st.nextToken();
        int vowels = 0, consonants = 0;
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (isVowel(c)) vowels++;
            else if (isLetter(c)) consonants++;
        }
        System.out.println(vowels + " " + consonants);
    }
}
