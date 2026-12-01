import java.io.*;
import java.util.*;

public class Main {
    // "QUICK" -> "Quick": first letter capital, the rest small.
    static String titleWord(String w) {
        return Character.toUpperCase(w.charAt(0)) + w.substring(1).toLowerCase();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        StringBuilder out = new StringBuilder();
        while (st.hasMoreTokens()) {
            if (out.length() > 0) out.append(' ');   // one space between words
            out.append(titleWord(st.nextToken()));
        }
        System.out.println(out);
    }
}
