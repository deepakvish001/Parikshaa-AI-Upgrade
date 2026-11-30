import java.util.*;

public class Main {
    static int[] a = {1, 2, 3};
    static boolean[] used = new boolean[3];   // used[i] is true while a[i] sits in cur
    static ArrayList<Integer> cur = new ArrayList<>();
    static int leaves = 0, calls = 0;

    // Fill the next place of cur with every item that is not used yet.
    static void permute() {
        calls++;
        if (cur.size() == a.length) {         // every place is filled: one permutation
            System.out.println(cur);
            leaves++;
            return;
        }
        for (int i = 0; i < a.length; i++) {
            if (used[i]) continue;            // a[i] is already in cur
            used[i] = true;
            cur.add(a[i]);
            permute();
            cur.remove(cur.size() - 1);       // undo both changes (backtrack)
            used[i] = false;
        }
    }

    public static void main(String[] args) {
        permute();
        System.out.println("leaves = " + leaves + ", calls = " + calls);
    }
}
