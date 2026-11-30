public class Main {
    static int[] a = {9, 8, 7, 6, 5, 4, 3, 2, 1};   // sorted, biggest first
    static int target = 20;
    static int[] suffix;                            // suffix[i] = a[i] + a[i+1] + ... + a[n-1]
    static long calls, ways;

    // mode 0: no pruning. mode 1: stop when the sum is too big.
    // mode 2: also stop when even taking everything left cannot reach the target.
    static void pick(int i, int sum, int mode) {
        calls++;
        if (mode >= 1 && sum > target) return;                  // too big already
        if (mode >= 2 && sum + suffix[i] < target) return;      // can never reach it
        if (i == a.length) {
            if (sum == target) ways++;
            return;
        }
        pick(i + 1, sum + a[i], mode);   // take a[i]
        pick(i + 1, sum, mode);          // leave a[i]
    }

    public static void main(String[] args) {
        int n = a.length;
        suffix = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + a[i];
        String[] names = {"no pruning", "too big", "too big + too small"};
        for (int mode = 0; mode < 3; mode++) {
            calls = ways = 0;
            pick(0, 0, mode);
            System.out.println(names[mode] + ": " + ways + " ways, " + calls + " calls");
        }
    }
}
