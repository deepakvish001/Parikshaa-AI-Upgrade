import java.io.*;
import java.util.*;

public class Main {
    // Wrong: no length check. When p is longer than w, substring(0, m) asks for more
    // characters than w has, and Java throws StringIndexOutOfBoundsException.
    static boolean startsWith(String w, String p) {
        return w.substring(0, p.length()).equals(p);
    }

    static boolean endsWith(String w, String p) {
        return w.substring(w.length() - p.length()).equals(p);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String w = st.nextToken(), p = st.nextToken();
            boolean a = startsWith(w, p), b = endsWith(w, p);
            out.append(a && b ? "BOTH" : a ? "START" : b ? "END" : "NONE").append('\n');
        }
        System.out.print(out);
    }
}
