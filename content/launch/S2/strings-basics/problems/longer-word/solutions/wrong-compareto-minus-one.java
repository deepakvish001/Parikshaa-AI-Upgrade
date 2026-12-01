import java.io.*;
import java.util.*;

public class Main {
    // Wrong: thinks compareTo returns exactly -1 when a comes first, and tests it with == -1.
    // compareTo returns the difference of the first two different characters ('d' - 'i' = -5),
    // so the test is usually false and the code returns b.
    static String longerWord(String a, String b) {
        if (a.length() != b.length()) return a.length() > b.length() ? a : b;
        if (a.compareTo(b) == -1) return a;
        return b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            out.append(longerWord(st.nextToken(), st.nextToken())).append('\n');
        }
        System.out.print(out);
    }
}
