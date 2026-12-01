import java.io.*;
import java.util.*;

public class Main {
    // M * 2^20 reaches 4096 * 2^20 = 2^32, which is above int: use long.
    static final long MB = 1024L * 1024;

    static int sizeOf(String type) {
        if (type.equals("char")) return 1;
        if (type.equals("int")) return 4;
        return 8;   // long and double
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long m = Long.parseLong(st.nextToken());
            int size = sizeOf(st.nextToken());       // viz: read
            long total = m * MB;                     // viz: bytes
            long count = total / size;               // viz: count
            out.append(count).append('\n');
        }
        System.out.print(out);
    }
}
