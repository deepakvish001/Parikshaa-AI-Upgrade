import java.util.*;

public class Main {
    static int[] a = {1, 2, 3};
    static boolean[] used = new boolean[3];
    static ArrayList<Integer> cur = new ArrayList<>();
    static int leaves = 0, calls = 0;

    // The used-array search, printing one line at every leaf.
    static void permute() {
        calls++;
        if (cur.size() == a.length) {
            leaves++;
            System.out.println("leaf " + leaves + ": " + cur);
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;
            used[i] = true;
            cur.add(a[i]);
            permute();
            cur.remove(cur.size() - 1);
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        permute();
        System.out.println("calls = " + calls + ", cur at the end = " + cur);
    }
}
