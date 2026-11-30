import java.io.*;
import java.util.*;

public class Main {
    // Wrong: rule 3 is "simplified" to A(m, n) = A(m - 1, n - 1). It does end,
    // but it skips the inner call, so A(1, 1) gives A(0, 0) = 1 instead of 3.
    static int ackermann(int m, int n) {
        if (m == 0) return n + 1;
        if (n == 0) return ackermann(m - 1, 1);
        return ackermann(m - 1, n - 1);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int m = Integer.parseInt(st.nextToken()), n = Integer.parseInt(st.nextToken());
            out.append(ackermann(m, n)).append('\n');
        }
        System.out.print(out);
    }
}
