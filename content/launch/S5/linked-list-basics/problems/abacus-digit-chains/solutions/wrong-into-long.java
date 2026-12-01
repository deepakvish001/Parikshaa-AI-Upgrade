import java.io.*;
import java.util.*;

public class Main {
    static class Digit {
        int d;
        Digit next;
        Digit(int d) { this.d = d; }
    }

    static Digit build(int[] digits) {
        Digit dummy = new Digit(0), tail = dummy;
        for (int d : digits) {
            tail.next = new Digit(d);
            tail = tail.next;
        }
        return dummy.next;
    }

    // BUG: turns each list into a long. A long holds at most 19 digits, so longer numbers
    // overflow silently and the sum is wrong.
    static long toNumber(Digit head) {
        long value = 0, place = 1;
        for (Digit c = head; c != null; c = c.next) {
            value += c.d * place;
            place *= 10;
        }
        return value;
    }

    static Digit addLists(Digit a, Digit b) {
        long sum = toNumber(a) + toNumber(b);
        Digit dummy = new Digit(0), tail = dummy;
        do {
            tail.next = new Digit((int) Math.abs(sum % 10));
            tail = tail.next;
            sum /= 10;
        } while (sum != 0);
        return dummy.next;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int t = in.nextInt();
        StringBuilder out = new StringBuilder();
        while (t-- > 0) {
            int la = in.nextInt(), lb = in.nextInt();
            int[] da = new int[la], db = new int[lb];
            for (int i = 0; i < la; i++) da[i] = in.nextInt();
            for (int i = 0; i < lb; i++) db[i] = in.nextInt();
            Digit head = addLists(build(da), build(db));
            for (Digit c = head; c != null; c = c.next) out.append(c.d).append(c.next != null ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
