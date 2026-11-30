public class Main {
    static long sumToRec(long n) {
        if (n == 0) return 0;
        return n + sumToRec(n - 1);  // depth n
    }

    static void solve() {
        System.out.println(sumToRec(100000));  // 10^5 frames deep
    }

    public static void main(String[] args) throws InterruptedException {
        // A new thread with a 128 MB stack (1 << 27 bytes) runs solve().
        Thread t = new Thread(null, () -> solve(), "main", 1 << 27);
        t.start();  // begin running solve() on the big stack
        t.join();   // main waits here until solve() has finished
    }
}
