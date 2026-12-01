import java.io.*;
import java.util.*;

// Mistake: the inner skip loops stop only at the ends of the line, not at the other pointer.
// On a line with no letters or digits, l runs to the last character and r to the first, they
// cross, and the program compares 2 punctuation marks: "?!" is called NO instead of YES.
public class Main {
    static boolean keep(char c) {
        return Character.isLetterOrDigit(c);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            String s = br.readLine();
            int n = s.length();
            int l = 0, r = n - 1;
            String answer = "YES";
            while (l < r) {
                while (l < n - 1 && !keep(s.charAt(l))) l++;
                while (r > 0 && !keep(s.charAt(r))) r--;
                if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) {
                    answer = "NO " + (l + 1) + " " + (r + 1);
                    break;
                }
                l++;
                r--;
            }
            out.append(answer).append('\n');
        }
        System.out.print(out);
    }
}
