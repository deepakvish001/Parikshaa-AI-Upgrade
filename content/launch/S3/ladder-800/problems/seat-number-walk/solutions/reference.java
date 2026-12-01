import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            long w = Long.parseLong(st.nextToken());
            long a = Long.parseLong(st.nextToken());
            long b = Long.parseLong(st.nextToken());
            // Seats are numbered from 1, so shift to 0 first, divide, and shift back.
            long ra = (a - 1) / w + 1, ca = (a - 1) % w + 1;                   // viz: seat-a
            long rb = (b - 1) / w + 1, cb = (b - 1) % w + 1;                   // viz: seat-b
            out.append(Math.abs(ra - rb) + Math.abs(ca - cb)).append('\n');    // viz: answer
        }
        PrintWriter pw = new PrintWriter(new BufferedWriter(new OutputStreamWriter(System.out)));
        pw.print(out);
        pw.flush();
    }
}
