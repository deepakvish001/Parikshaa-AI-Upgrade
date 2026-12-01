import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the count of removed bulbs is a static field that is never reset,
    // so every test after the first also counts the removals of the earlier tests.
    static int removed = 0;

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            String s = br.readLine().trim();
            StringBuilder kept = new StringBuilder();
            for (int i = 0; i < s.length(); i++) {
                if (i > 0 && s.charAt(i) == s.charAt(i - 1)) removed++;
                else kept.append(s.charAt(i));
            }
            out.append(removed).append(' ').append(kept).append('\n');
        }
        System.out.print(out);
    }
}
