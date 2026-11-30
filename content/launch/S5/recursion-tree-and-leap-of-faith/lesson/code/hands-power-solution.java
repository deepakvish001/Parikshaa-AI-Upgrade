import java.util.*;

public class Main {
    // Return (b ^ e) % m. Halve e in every call, so there are about log2(e) calls.
    static long power(long b, long e, long m) {
        if (e == 0) return 1 % m;               // b^0 = 1 (and 1 % 1 = 0)
        long half = power(b, e / 2, m);         // trust it: b^(e/2) % m
        long res = half * half % m;
        if (e % 2 == 1) res = res * (b % m) % m;
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long b = sc.nextLong(), e = sc.nextLong(), m = sc.nextLong();
        System.out.println(power(b, e, m));
    }
}
