import java.io.*;
import java.util.*;

public class Main {
    // Wrong: 1 << (k - 1) is computed with an int 1. For k - 1 = 31 it is negative,
    // and for k - 1 >= 32 Java uses only the last 5 bits of the shift (1 << 32 is 1).
    // Storing the result in a long is too late, so big patterns give wrong colours.
    static char tileColour(int k, long r, long c) {
        if (k == 0) return 'D';
        long half = 1 << (k - 1);
        boolean flip = r > half && c > half;
        long nr = r > half ? r - half : r;
        long nc = c > half ? c - half : c;
        char inner = tileColour(k - 1, nr, nc);
        if (flip) return inner == 'D' ? 'L' : 'D';
        return inner;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int k = Integer.parseInt(st.nextToken());
            long r = Long.parseLong(st.nextToken());
            long c = Long.parseLong(st.nextToken());
            out.append(tileColour(k, r, c)).append('\n');
        }
        System.out.print(out);
    }
}
