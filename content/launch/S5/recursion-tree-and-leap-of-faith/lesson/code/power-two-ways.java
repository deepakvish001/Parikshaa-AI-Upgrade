public class Main {
    static final long MOD = 1000000007L;
    static long slowCalls = 0, fastCalls = 0;

    // One call per unit of e: e + 1 calls, depth e.
    static long slowPower(long b, long e) {
        slowCalls++;
        if (e == 0) return 1;
        return b * slowPower(b, e - 1) % MOD;
    }

    // e is halved each time: about log2(e) + 2 calls, depth the same.
    static long fastPower(long b, long e) {
        fastCalls++;
        if (e == 0) return 1;
        long half = fastPower(b, e / 2);  // trust it: b^(e/2)
        long res = half * half % MOD;
        if (e % 2 == 1) res = res * b % MOD;
        return res;
    }

    public static void main(String[] args) {
        long e = 1000;
        long s = slowPower(3, e), f = fastPower(3, e);
        System.out.println(s + " " + f);
        System.out.println("slow calls = " + slowCalls + ", fast calls = " + fastCalls);
    }
}
