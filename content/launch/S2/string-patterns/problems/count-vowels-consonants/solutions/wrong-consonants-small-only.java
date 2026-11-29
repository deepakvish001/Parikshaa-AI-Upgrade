import java.io.*;
import java.util.*;

public class Main {
    // Wrong: counts consonants as the small letters that are not vowels, so every capital
    // consonant (like the S, K and Y of SKY) is not counted at all.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            String w = br.readLine().trim();
            int v = 0, c = 0;
            for (int i = 0; i < w.length(); i++) {
                char ch = w.charAt(i);
                if ("aeiouAEIOU".indexOf(ch) >= 0) v++;
                else if (ch >= 'a' && ch <= 'z') c++;
            }
            out.append(v).append(' ').append(c).append('\n');
        }
        System.out.print(out);
    }
}
