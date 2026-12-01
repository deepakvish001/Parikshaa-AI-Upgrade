import java.io.*;
import java.util.*;

public class Main {
    static char letter;

    // Wrong: computes the middle with an int shift, 1 << (n - 1). In Java an int shift only
    // uses the low 5 bits of the distance, so for n >= 33 the "middle" is a small wrong number
    // (1 << 32 is 1), and the counts come out wrong.
    static long crease(int n, long p) {
        if (n == 1) {
            letter = 'V';
            return 1;
        }
        long mid = 1 << (n - 1);
        if (p < mid) return crease(n - 1, p);
        if (p == mid) {
            letter = 'V';
            return (1 << (n - 2)) + 1;
        }
        long q = 2 * mid - p;
        long sub = crease(n - 1, q);
        char c = letter;
        long pre = sub - (c == 'V' ? 1 : 0);
        letter = (c == 'V') ? 'M' : 'V';
        return 1 + (p - mid) + pre;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(br.readLine().trim());
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            long p = Long.parseLong(st.nextToken());
            long cnt = crease(n, p);
            out.append(letter).append(' ').append(cnt).append('\n');
        }
        System.out.print(out);
    }
}
