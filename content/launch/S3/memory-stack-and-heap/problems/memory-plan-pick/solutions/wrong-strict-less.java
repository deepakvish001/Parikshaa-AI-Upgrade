import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses < instead of <=, so a plan that needs exactly M MB is rejected.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken());
            long limit = Long.parseLong(st.nextToken()) << 20;
            if (4 * n < limit) out.append("INT\n");
            else if (n < limit) out.append("BYTE\n");
            else if ((n + 7) / 8 < limit) out.append("BIT\n");
            else out.append("NONE\n");
        }
        System.out.print(out);
    }
}
