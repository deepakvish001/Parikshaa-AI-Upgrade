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

    // Wrong: keeps the lengths in int. A rod longer than 2147483647 does not fit,
    // so Integer.parseInt throws and the program crashes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        int g = 0;
        for (int k = 0; k < n; k++) {
            int length = Integer.parseInt(st.nextToken());
            g = gcdOf(g, length);
        }
        System.out.println(g);
    }
}
