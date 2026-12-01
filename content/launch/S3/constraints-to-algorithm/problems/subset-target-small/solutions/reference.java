import java.io.*;

public class Main {
    // sums holds the total of every subset of the invoices seen so far.
    // Each new invoice doubles the list: old totals, then old totals + x. 2^20 = 1048576 totals at most.
    // A total reaches 20 * 10^9 = 2 * 10^10, past int, so the totals are long.
    static String canPay(long[] a, long t) {
        long[] sums = new long[1 << a.length];
        int size = 1;
        for (long x : a) {
            for (int i = 0; i < size; i++) {
                sums[size + i] = sums[i] + x;                    // viz: add
            }
            size *= 2;
        }
        boolean found = contains(sums, size, t);                 // viz: check
        return found ? "YES" : "NO";
    }

    static boolean contains(long[] sums, int size, long t) {
        for (int i = 0; i < size; i++) if (sums[i] == t) return true;
        return false;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = (int) readLong(in);
        long t = readLong(in);
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = readLong(in);
        String answer = canPay(a, t);                            // viz: answer
        System.out.print(answer + "\n");
    }

    // Reads one whole number digit by digit into a long (T can pass 2^31).
    static long readLong(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        long value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
