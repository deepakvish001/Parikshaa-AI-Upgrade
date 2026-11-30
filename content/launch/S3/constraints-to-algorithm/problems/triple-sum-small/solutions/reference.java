import java.io.*;

public class Main {
    static final int MAXP = 1000;

    // Fix the middle item j and the last item k; the first item i < j must have
    // price need = T - a[j] - a[k]. cnt[p] counts the items before j with price p.
    static long countHampers(int[] a, int t) {
        long[] cnt = new long[MAXP + 1];
        long total = 0;
        int n = a.length;
        for (int j = 0; j < n; j++) {
            for (int k = j + 1; k < n; k++) {
                int need = t - a[j] - a[k];
                if (need >= 0 && need <= MAXP) {
                    total += cnt[need];                   // viz: add
                }
            }
            cnt[a[j]]++;                                  // viz: seen
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int t = readInt(in);
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = readInt(in);
        long answer = countHampers(a, t);                 // viz: answer
        System.out.print(answer + "\n");
    }

    // Reads one whole number (the input has no negative numbers).
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
