import java.io.*;
import java.util.*;

public class Main {
    // Bug: reads 1 number per line with Integer.parseInt(br.readLine().trim()). A line with 2
    // numbers ("4 -2") or a blank line ("") is not 1 number, so parseInt throws
    // NumberFormatException and the program crashes.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        PrintWriter out = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        int n = Integer.parseInt(br.readLine().trim());
        long total = 0, best = 0;
        int bestPos = 0;
        for (int i = 1; i <= n; i++) {
            long x = Integer.parseInt(br.readLine().trim());
            total += x;
            if (i == 1 || x > best) {
                best = x;
                bestPos = i;
            }
        }
        out.println(total);
        out.println(best + " " + bestPos);
        out.flush();
    }
}
