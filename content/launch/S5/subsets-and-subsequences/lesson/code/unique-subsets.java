import java.util.*;

public class Main {
    // Plain pick/not-pick: it makes repeats when a has equal values.
    static void naive(int[] a, int i, ArrayList<Integer> cur, List<List<Integer>> out) {
        if (i == a.length) { out.add(new ArrayList<>(cur)); return; }
        cur.add(a[i]);
        naive(a, i + 1, cur, out);
        cur.remove(cur.size() - 1);
        naive(a, i + 1, cur, out);
    }

    // Loop form: each call chooses the NEXT item to add, from start onwards.
    static void uniqueSubsets(int[] a, int start, ArrayList<Integer> cur, List<List<Integer>> out) {
        out.add(new ArrayList<>(cur));                     // every node is a subset
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;   // same value at this level: skip
            cur.add(a[i]);
            uniqueSubsets(a, i + 1, cur, out);
            cur.remove(cur.size() - 1);
        }
    }

    public static void main(String[] args) {
        int[] a = {2, 1, 2};
        Arrays.sort(a);                                    // equal values side by side: 1 2 2
        List<List<Integer>> rep = new ArrayList<>(), uni = new ArrayList<>();
        naive(a, 0, new ArrayList<>(), rep);
        uniqueSubsets(a, 0, new ArrayList<>(), uni);
        StringBuilder sb = new StringBuilder("naive (" + rep.size() + "):");
        for (List<Integer> s : rep) sb.append(" ").append(s);
        sb.append("\nunique (" + uni.size() + "):");
        for (List<Integer> s : uni) sb.append(" ").append(s);
        System.out.println(sb);
    }
}
