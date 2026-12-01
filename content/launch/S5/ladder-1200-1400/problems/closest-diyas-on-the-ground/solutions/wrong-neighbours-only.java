import java.io.*;
import java.util.*;

public class Main {
    // Wrong: sorts the diyas by x and checks only each diya with the next one in that order.
    // Two diyas close in x can be far apart in y, and the true closest pair can be split by
    // a diya that lies between them in x but far away in y.
    public static void main(String[] args) throws IOException {
        StreamTokenizer in = new StreamTokenizer(new BufferedReader(new InputStreamReader(System.in)));
        in.nextToken();
        int n = (int) in.nval;
        long[][] p = new long[n][2];
        for (int i = 0; i < n; i++) {
            in.nextToken();
            p[i][0] = (long) in.nval;
            in.nextToken();
            p[i][1] = (long) in.nval;
        }
        Arrays.sort(p, (a, b) -> a[0] != b[0] ? Long.compare(a[0], b[0]) : Long.compare(a[1], b[1]));
        long best = Long.MAX_VALUE;
        for (int i = 0; i + 1 < n; i++) {
            long dx = p[i + 1][0] - p[i][0], dy = p[i + 1][1] - p[i][1];
            best = Math.min(best, dx * dx + dy * dy);
        }
        System.out.println(best);
    }
}
