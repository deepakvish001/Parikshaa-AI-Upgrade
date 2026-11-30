import java.io.*;
import java.util.*;

public class Main {
    // 256 MB with 1 MB = 2^20 bytes. The largest grid needs 10^6 * 10^6 * 8 = 8 * 10^12 bytes: long.
    static final long LIMIT = 256L * 1024 * 1024;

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
            long r = Long.parseLong(st.nextToken());
            long c = Long.parseLong(st.nextToken());
            int size = sizeOf(st.nextToken());                        // viz: read
            long need = r * c * size;                                 // viz: need
            String verdict = need <= LIMIT ? "FITS" : "TOO-BIG";      // viz: verdict
            out.append(need).append(' ').append(verdict).append('\n');
        }
        System.out.print(out);
    }
}
