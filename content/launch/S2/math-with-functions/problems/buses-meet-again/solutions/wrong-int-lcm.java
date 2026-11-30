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

    // Wrong: the formula and the order are right, but everything is int.
    // An lcm above 2147483647 wraps around and prints a wrong (even negative) number.
    static int lcmOf(int a, int b) {
        return a / gcdOf(a, b) * b;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int a = Integer.parseInt(st.nextToken()), b = Integer.parseInt(st.nextToken());
            out.append(lcmOf(a, b)).append('\n');
        }
        System.out.print(out);
    }
}
