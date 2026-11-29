import java.io.*;
import java.util.*;

public class Main {
    // Wrong: a word joins the part only if the new length is below 160 (it uses <), so a part of exactly 160 characters
    // is split and one more SMS is counted.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            String[] words = br.readLine().trim().split(" ");
            int parts = 1, length = words[0].length();
            for (int i = 1; i < words.length; i++) {
                int w = words[i].length();
                if (length + 1 + w < 160) {
                    length += 1 + w;
                } else {
                    parts++;
                    length = w;
                }
            }
            out.append(parts).append('\n');
        }
        System.out.print(out);
    }
}
