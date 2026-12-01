import java.io.*;
import java.util.*;

public class Main {
    // Bug: uses < instead of <=, so a grid of exactly 256 MB is called TOO-BIG.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int q = 0; q < t; q++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long r = Long.parseLong(st.nextToken());
            long c = Long.parseLong(st.nextToken());
            String type = st.nextToken();
            long size = type.equals("char") ? 1 : type.equals("int") ? 4 : 8;
            long need = r * c * size;
            out.append(need).append(' ').append(need < 256L * 1024 * 1024 ? "FITS" : "TOO-BIG").append('\n');
        }
        System.out.print(out);
    }
}
