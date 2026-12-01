import java.util.*;

public class Main {
    static int[] a = {1, 2, 3};
    static List<String> all = new ArrayList<>();

    static void swap(int i, int j) {
        int t = a[i]; a[i] = a[j]; a[j] = t;
    }

    // Places 0..i-1 are fixed. Bring each of a[i..n-1] to place i, then fix the rest.
    static void permute(int i) {
        if (i == a.length) {
            all.add(Arrays.toString(a));
            System.out.println(Arrays.toString(a));
            return;
        }
        for (int j = i; j < a.length; j++) {
            swap(i, j);       // a[j] moves to place i
            permute(i + 1);
            swap(i, j);       // swap back: a is as it was before (backtrack)
        }
    }

    public static void main(String[] args) {
        permute(0);
        boolean sorted = true;   // one-digit items, so string order is number order here
        for (int k = 1; k < all.size(); k++)
            if (all.get(k - 1).compareTo(all.get(k)) > 0) sorted = false;
        System.out.println("in dictionary order: " + (sorted ? "yes" : "no"));
        System.out.println("a at the end: " + Arrays.toString(a));
    }
}
