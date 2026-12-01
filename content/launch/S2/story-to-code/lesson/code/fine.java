import java.io.*;
import java.util.*;

public class Main {
    // Library fine: a book is due on day `due` and returned on day `ret`.
    // No fine if it is on time. Each of the first 7 late days costs 2 rupees; every later day costs 5.
    static long fine(long due, long ret) {
        long late = ret - due;
        if (late <= 0) return 0;
        if (late <= 7) return 2 * late;
        return 2 * 7 + 5 * (late - 7);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long due = Long.parseLong(st.nextToken()), ret = Long.parseLong(st.nextToken());
            out.append(fine(due, ret)).append('\n');
        }
        System.out.print(out);
    }
}
