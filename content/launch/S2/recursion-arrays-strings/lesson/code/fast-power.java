public class Main {
    // b^e by halving e: about log2(e) calls deep.
    static long fastPow(long b, long e) {
        if (e == 0) return 1;
        long half = fastPow(b, e / 2);       // ONE call, used twice
        if (e % 2 == 0) return half * half;
        return half * half * b;
    }

    // The same, with every product taken % m (m below about 3·10^9 keeps it in 64-bit).
    static long powMod(long b, long e, long m) {
        if (e == 0) return 1 % m;
        long half = powMod(b, e / 2, m);
        long sq = half * half % m;
        return e % 2 == 0 ? sq : sq * (b % m) % m;
    }

    public static void main(String[] args) {
        System.out.println("2^10 = " + fastPow(2, 10));
        System.out.println("2^62 = " + fastPow(2, 62));
        System.out.println("2^1000000000 mod 1000000007 = " + powMod(2, 1000000000, 1000000007));
    }
}
