import java.util.*;

public class Main {
    // Java traps: add a COPY of the working list to the result, and run deep
    // recursion on a thread with a big stack to avoid StackOverflowError.
    static List<List<Integer>> result = new ArrayList<>();

    static void subsets(int[] a, int i, List<Integer> cur) {
        if (i == a.length) { result.add(new ArrayList<>(cur)); return; } // copy, not cur itself
        cur.add(a[i]);
        subsets(a, i + 1, cur);
        cur.remove(cur.size() - 1);                                       // undo
        subsets(a, i + 1, cur);
    }

    static long sumTo(int n) {             // depth n: too deep for a small default stack
        if (n == 0) return 0;
        return n + sumTo(n - 1);
    }

    static void solve() {
        int[] a = {1, 2, 3};
        List<Integer> cur = new ArrayList<>();
        subsets(a, 0, cur);
        StringBuilder sb = new StringBuilder();
        sb.append(result.size()).append(" subsets:");
        for (List<Integer> s : result) {
            sb.append(" {");
            for (int k = 0; k < s.size(); k++) sb.append(k > 0 ? "," : "").append(s.get(k));
            sb.append("}");
        }
        System.out.println(sb);
        System.out.println("cur is empty again: " + (cur.isEmpty() ? "yes" : "no"));
        System.out.println("sumTo(100000) = " + sumTo(100000));
    }

    public static void main(String[] args) throws InterruptedException {
        Thread t = new Thread(null, Main::solve, "main", 1 << 27);   // 128 MB stack
        t.start();
        t.join();
    }
}
