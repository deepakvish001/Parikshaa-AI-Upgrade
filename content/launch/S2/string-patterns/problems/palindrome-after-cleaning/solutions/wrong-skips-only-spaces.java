import java.io.*;
import java.util.*;

public class Main {
    // Wrong: skips only spaces, so punctuation stays in and is compared like a letter.
    // "Top spot!" compares 'T' with '!' and says NO.
    static boolean isCleanPalindrome(String line) {
        int i = 0, j = line.length() - 1;
        while (i < j) {
            if (line.charAt(i) == ' ') i++;
            else if (line.charAt(j) == ' ') j--;
            else {
                if (Character.toLowerCase(line.charAt(i)) != Character.toLowerCase(line.charAt(j))) return false;
                i++;
                j--;
            }
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(isCleanPalindrome(br.readLine()) ? "YES" : "NO").append('\n');
        System.out.print(out);
    }
}
