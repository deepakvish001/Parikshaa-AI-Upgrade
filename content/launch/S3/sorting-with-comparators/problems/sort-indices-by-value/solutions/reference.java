import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in);
        int[] bal = new int[n];
        for (int i = 0; i < n; i++) bal[i] = nextInt(in);
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;   // viz: start
        // A comparator needs objects, so the positions are Integer. Integer.compare never
        // overflows (bal[i] - bal[j] can reach 4 * 10^9). Ties go to the smaller position.
        Comparator<Integer> before = (i, j) -> bal[i] != bal[j] ? Integer.compare(bal[i], bal[j]) : Integer.compare(i, j);
        Arrays.sort(order, before);   // viz: sort
        StringBuilder out = new StringBuilder();
        for (int i : order) {
            out.append(i + 1).append(' ');   // viz: emit
        }
        out.setCharAt(out.length() - 1, '\n');
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = b == '-';
        if (neg) b = in.read();
        int value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return neg ? -value : value;
    }
}
