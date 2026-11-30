import java.io.*;
import java.util.*;

public class Main {
    static boolean isNumber(String w) {
        for (int i = 0; i < w.length(); i++) {
            char ch = w.charAt(i);
            if (ch < '0' || ch > '9') return false;
        }
        return true;
    }

    // Wrong: converts each number with Integer.parseInt. A number above 2147483647, such as
    // 1000000000000, throws NumberFormatException and the program crashes.
    static long lineTotal(String line) {
        StringTokenizer st = new StringTokenizer(line);
        long total = 0;
        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            if (isNumber(w)) total += Integer.parseInt(w);
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) out.append(lineTotal(br.readLine())).append('\n');
        System.out.print(out);
    }
}
