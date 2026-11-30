import java.io.*;

public class Main {
    // A loop, not recursion: n can be 10^6, far deeper than the stack allows.
    // balance <= 9 * 10^6 and total < 10^9 + 7, so long is more than enough.
    static final long MOD = 1000000007L;

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = 0;
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        while (c >= '0' && c <= '9') {
            n = n * 10 + (c - '0');
            c = in.read();
        }
        while (c < '0' || c > '9') c = in.read();   // skip to the first digit of the string
        long balance = 0, total = 0;
        for (int i = 0; i < n; i++) {
            balance += c - '0';                      // viz: add
            total = (total + balance) % MOD;         // viz: total
            c = in.read();
        }
        System.out.print(balance + "\n" + total + "\n");
    }
}
