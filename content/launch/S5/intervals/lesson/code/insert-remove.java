import java.util.*;

public class Main {
    // The road list stays sorted and has no overlaps. Each change is one pass: O(n).

    // Insert [a, b]: copy the stretches that end before a, swallow the ones that touch or overlap, copy the rest.
    static List<int[]> insertOne(List<int[]> v, int a, int b) {
        List<int[]> res = new ArrayList<>();
        int i = 0;
        while (i < v.size() && v.get(i)[1] < a) res.add(v.get(i++));  // ends before the new one
        while (i < v.size() && v.get(i)[0] <= b) {                     // touches or overlaps it
            a = Math.min(a, v.get(i)[0]);
            b = Math.max(b, v.get(i)[1]);
            i++;
        }
        res.add(new int[]{a, b});
        while (i < v.size()) res.add(v.get(i++));                      // starts after it
        return res;
    }

    // Remove [a, b] (that part of the road opens again): keep only the pieces outside it.
    static List<int[]> removeOne(List<int[]> v, int a, int b) {
        List<int[]> res = new ArrayList<>();
        for (int[] p : v) {
            int l = p[0], r = p[1];
            if (r <= a || l >= b) {  // no shared length: keep it whole
                res.add(p);
                continue;
            }
            if (l < a) res.add(new int[]{l, a});  // the piece left of the hole
            if (r > b) res.add(new int[]{b, r});  // the piece right of the hole
        }
        return res;
    }

    static StringBuilder out = new StringBuilder();

    static void print(String what, List<int[]> v) {
        int km = 0;
        out.append(what).append(":");
        for (int[] p : v) {
            out.append(" [").append(p[0]).append(",").append(p[1]).append("]");
            km += p[1] - p[0];
        }
        out.append("  (").append(km).append(" km)\n");
    }

    public static void main(String[] args) {
        List<int[]> road = new ArrayList<>(List.of(new int[]{3, 10}, new int[]{12, 18}, new int[]{30, 34}, new int[]{40, 41}));
        print("start", road);
        road = insertOne(road, 9, 13);
        print("insert [9,13]", road);
        road = insertOne(road, 20, 25);
        print("insert [20,25]", road);
        road = insertOne(road, 25, 30);
        print("insert [25,30]", road);
        road = removeOne(road, 15, 22);
        print("remove [15,22]", road);
        road = removeOne(road, 26, 28);
        print("remove [26,28]", road);
        System.out.print(out);
    }
}
