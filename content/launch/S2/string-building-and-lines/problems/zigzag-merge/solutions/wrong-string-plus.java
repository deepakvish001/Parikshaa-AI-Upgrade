import java.io.*;
import java.util.*;

public class Main {
    // Wrong (too slow): builds the answer with String r += c. A Java String never changes,
    // so every += copies the whole string built so far. Right answers, but a word of
    // 800000 letters means hundreds of billions of copied characters.
    static String zigzagMerge(String a, String b) {
        int m = Math.min(a.length(), b.length());
        String r = "";
        for (int i = 0; i < m; i++) {
            r += a.charAt(i);
            r += b.charAt(i);
        }
        for (int i = m; i < a.length(); i++) r += a.charAt(i);
        for (int i = m; i < b.length(); i++) r += b.charAt(i);
        return r;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            out.append(zigzagMerge(st.nextToken(), st.nextToken())).append('\n');
        }
        System.out.print(out);
    }
}
