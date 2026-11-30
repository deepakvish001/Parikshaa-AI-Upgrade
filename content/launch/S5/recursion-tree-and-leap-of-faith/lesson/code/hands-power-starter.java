import java.util.*;

public class Main {
    // Return (b ^ e) % m. Halve e in every call, so there are about log2(e) calls.
    static long power(long b, long e, long m) {
        // TODO: your code here
        return 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long b = sc.nextLong(), e = sc.nextLong(), m = sc.nextLong();
        System.out.println(power(b, e, m));
    }
}
