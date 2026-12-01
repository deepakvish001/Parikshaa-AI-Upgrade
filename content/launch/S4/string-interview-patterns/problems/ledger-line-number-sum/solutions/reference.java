import java.io.*;
import java.util.*;

public class Main {
    // One optional sign, then at least 1 digit, and nothing else.
    static boolean isInteger(String tok) {
        int start = (tok.charAt(0) == '+' || tok.charAt(0) == '-') ? 1 : 0;
        if (start == tok.length()) return false;
        for (int i = start; i < tok.length(); i++) {
            char ch = tok.charAt(i);
            if (ch < '0' || ch > '9') return false;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        String line = br.readLine();
        if (line == null) line = "";
        StringTokenizer st = new StringTokenizer(line, " ");
        long count = 0, total = 0, skipped = 0;  // the total can pass 2^31, so long
        while (st.hasMoreTokens()) {
            String tok = st.nextToken();
            if (isInteger(tok)) {
                count++;
                total += Long.parseLong(tok);  // viz: number
            } else {
                skipped++;  // viz: word
            }
        }
        System.out.println(count + " " + total);
    }
}
