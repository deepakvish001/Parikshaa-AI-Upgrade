import java.io.*;
import java.util.*;

public class Main {
    // Wrong: compares a and b, then returns that winner without ever looking at c.
    static long maxOfThree(long a, long b, long c) {
        long best = a > b ? a : b;
        return best;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = new StringTokenizer(br.readLine());
        int t = Integer.parseInt(st.nextToken());
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < t; k++) {
            st = new StringTokenizer(br.readLine());
            long a = Long.parseLong(st.nextToken()), b = Long.parseLong(st.nextToken()), c = Long.parseLong(st.nextToken());
            out.append(maxOfThree(a, b, c)).append('\n');
        }
        System.out.print(out);
    }
}
