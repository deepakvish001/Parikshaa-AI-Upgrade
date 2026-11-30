import java.io.*;
import java.util.*;

public class Main {
    // n reaches 10^10 and 4n reaches 4 * 10^10: every byte count is long.
    // A bit array needs ceil(n / 8) bytes = (n + 7) / 8 in whole numbers.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long n = Long.parseLong(st.nextToken());
            long m = Long.parseLong(st.nextToken());
            long limit = m * (1L << 20);                                            // viz: limit
            long intBytes = 4 * n, byteBytes = n, bitBytes = (n + 7) / 8;           // viz: sizes
            String plan;
            if (intBytes <= limit) plan = "INT";
            else if (byteBytes <= limit) plan = "BYTE";
            else if (bitBytes <= limit) plan = "BIT";
            else plan = "NONE";
            out.append(plan).append('\n');                                          // viz: plan
        }
        System.out.print(out);
    }
}
