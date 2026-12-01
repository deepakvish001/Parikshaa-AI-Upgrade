import java.io.*;
import java.util.*;

public class Main {
    // One generic method for every type that can compare itself: Long and String here.
    // Generics take objects only, so a long is boxed into a Long first (10^4 boxes: cheap).
    static <T extends Comparable<T>> T bigger(T a, T b) {
        if (a.compareTo(b) < 0) {
            return b;                                            // viz: second
        }
        return a;                                                // viz: first
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < t; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String kind = st.nextToken(), x = st.nextToken(), y = st.nextToken();
            String best;
            if (kind.equals("num")) {
                Long a = Long.parseLong(x), b = Long.parseLong(y);   // viz: num
                best = String.valueOf(bigger(a, b));                 // compareTo, never ==
            } else {
                String a = x, b = y;                                 // viz: word
                best = bigger(a, b);
            }
            out.append(best).append('\n');                           // viz: answer
        }
        System.out.print(out);
    }
}
