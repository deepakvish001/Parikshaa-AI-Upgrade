import java.io.*;
import java.util.*;

public class Main {
    // Bug: ArrayList<Integer> boxes every value. 5 * 10^6 Integer objects of about 16 bytes, plus the
    // references and the spare room of a growing list, need over 100 MB: OutOfMemoryError at 64 MB.
    public static void main(String[] args) throws IOException {
        StringTokenizer st = new StringTokenizer(new BufferedReader(new InputStreamReader(System.in)).readLine());
        int n = Integer.parseInt(st.nextToken());
        long x = Long.parseLong(st.nextToken());
        long A = Long.parseLong(st.nextToken());
        long C = Long.parseLong(st.nextToken());
        final long M = 1_000_000_001L, P = 1_000_000_007L;
        List<Integer> a = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            x = (A * x + C) % M;
            a.add((int) x);
        }
        long total = 0;
        for (int i = 0; i < n; i++) total = (total + (long) a.get(i) * a.get(n - 1 - i) % P) % P;
        System.out.println(total);
    }
}
