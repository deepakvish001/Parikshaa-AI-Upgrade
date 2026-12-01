import java.io.*;
import java.util.*;

public class Main {
    static int gcdOf(int a, int b) {
        while (b != 0) {
            int r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int a = Integer.parseInt(st.nextToken()), b = Integer.parseInt(st.nextToken());
            int g = gcdOf(a, b);
            // Wrong: a * b is worked out in int before it is stored in the long,
            // so for big halls it overflows past 2147483647 and the count is garbage.
            long count = a * b / (g * g);
            out.append(g).append(' ').append(count).append('\n');
        }
        System.out.print(out);
    }
}
