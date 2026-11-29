import java.io.*;
import java.util.*;

public class Main {
    // Wrong: the loop runs while j < k - 1, so it makes only k - 1 copies
    // (and k = 1 gives an empty line).
    static String repeatPattern(String w, int k) {
        StringBuilder r = new StringBuilder();
        for (int j = 0; j < k - 1; j++) {
            if (j > 0) r.append('-');
            r.append(w);
        }
        return r.toString();
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String w = st.nextToken();
            int k = Integer.parseInt(st.nextToken());
            out.append(repeatPattern(w, k)).append('\n');
        }
        System.out.print(out);
    }
}
