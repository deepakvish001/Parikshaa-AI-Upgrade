import java.util.*;

public class Main {
    // a is sorted. Add every unique subset to out, in the order the loop form visits them.
    static void build(int[] a, int start, ArrayList<Integer> cur, List<List<Integer>> out) {
        out.add(new ArrayList<>(cur));                     // a copy of the current subset
        for (int i = start; i < a.length; i++) {
            if (i > start && a[i] == a[i - 1]) continue;   // same value at this level: skip
            cur.add(a[i]);
            build(a, i + 1, cur, out);
            cur.remove(cur.size() - 1);                    // backtrack
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();
        Arrays.sort(a);
        List<List<Integer>> out = new ArrayList<>();
        build(a, 0, new ArrayList<>(), out);
        StringBuilder sb = new StringBuilder();
        sb.append(out.size()).append("\n");
        for (List<Integer> s : out) sb.append(s).append("\n");
        System.out.print(sb);
    }
}
