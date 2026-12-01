import java.util.*;

public class Main {
    // A lab has 2 microscopes. A booking [s, e) asks for one of them from minute s up to minute e.
    // The calendar is a TreeMap: time -> change (+1 at a start, -1 at an end). Walking it in key
    // order with a running sum gives how many are in use at every moment.
    static TreeMap<Integer, Integer> cal = new TreeMap<>();

    static boolean book(int s, int e, int limit) {
        cal.merge(s, 1, Integer::sum);
        cal.merge(e, -1, Integer::sum);
        int cur = 0;
        for (int d : cal.values()) {
            cur += d;
            if (cur > limit) {  // too many at once: undo and refuse
                cal.merge(s, -1, Integer::sum);
                cal.merge(e, 1, Integer::sum);
                if (cal.get(s) == 0) cal.remove(s);
                if (cal.get(e) == 0) cal.remove(e);
                return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        int[][] req = {{10, 20}, {15, 25}, {12, 18}, {20, 30}, {5, 10}, {24, 28}, {25, 26}};
        StringBuilder out = new StringBuilder();
        for (int[] r : req)
            out.append("[").append(r[0]).append(",").append(r[1]).append("): ")
               .append(book(r[0], r[1], 2) ? "ACCEPT" : "REJECT").append("\n");
        out.append("in use:");
        int cur = 0;
        for (Map.Entry<Integer, Integer> en : cal.entrySet()) {
            if (en.getValue() == 0) continue;
            cur += en.getValue();
            out.append(" ").append(en.getKey()).append("->").append(cur);
        }
        out.append("\n");
        System.out.print(out);
    }
}
