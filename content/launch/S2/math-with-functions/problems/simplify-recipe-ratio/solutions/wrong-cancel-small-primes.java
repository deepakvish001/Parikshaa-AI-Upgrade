import java.io.*;
import java.util.*;

public class Main {
    // Wrong: cancels only the common factors 2, 3 and 5, the way we do it by hand
    // at school. A common factor like 7 (14:21) is never cancelled.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        int[] small = {2, 3, 5};
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long a = Long.parseLong(st.nextToken()), b = Long.parseLong(st.nextToken());
            for (int f : small) {
                while (a % f == 0 && b % f == 0) {
                    a /= f;
                    b /= f;
                }
            }
            out.append(a).append(':').append(b).append('\n');
        }
        System.out.print(out);
    }
}
