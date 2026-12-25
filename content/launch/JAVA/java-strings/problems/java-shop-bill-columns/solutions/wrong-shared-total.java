import java.io.*;
import java.util.*;

public class Main {
    static class Bill {
        private int rows;
        private static long sum;

        String add(String item, int qty, int paise) {
            int amount = qty * paise;
            rows++;
            sum += amount;
            return String.format(Locale.ROOT, "%03d|%-8.8s|%4d|%9.2f|", rows, item, qty, amount / 100.0);
        }

        String total() {
            return String.format(Locale.ROOT, "TOTAL%21.2f|", sum / 100.0);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        Bill a = new Bill();
        Bill b = new Bill();
        StringBuilder out = new StringBuilder();
        while (n-- > 0) {
            String[] p = br.readLine().trim().split(" ");
            Bill bill = p[0].equals("A") ? a : b;
            out.append(bill.add(p[1], Integer.parseInt(p[2]), Integer.parseInt(p[3]))).append('\n');
        }
        out.append(a.total()).append('\n').append(b.total()).append('\n');
        System.out.print(out.toString().replace(' ', '.'));
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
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
