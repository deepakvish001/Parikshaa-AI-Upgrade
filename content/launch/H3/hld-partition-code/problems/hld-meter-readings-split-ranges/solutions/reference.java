import java.io.*;
import java.util.*;

/** What a split did: the number that was split, the new number and where the new partition starts. */
record Split(int from, int to, int start) {}

class Ranges {
    private static class Partition {
        final int number;
        TreeSet<Integer> meters = new TreeSet<>();

        Partition(int number) {
            this.number = number;
        }
    }

    private final int limit;
    private final TreeMap<Integer, Partition> byStart = new TreeMap<>();

    Ranges(int limit) {
        this.limit = limit;
        byStart.put(0, new Partition(1));
    }

    private Partition covering(int meter) {
        return byStart.floorEntry(meter).getValue();
    }

    Split add(int meter) {
        Partition left = covering(meter);
        left.meters.add(meter);
        if (left.meters.size() <= limit) return null;
        List<Integer> sorted = new ArrayList<>(left.meters);
        int middle = sorted.size() / 2;
        int start = sorted.get(middle);
        Partition right = new Partition(byStart.size() + 1);
        left.meters = new TreeSet<>(sorted.subList(0, middle));
        right.meters.addAll(sorted.subList(middle, sorted.size()));
        byStart.put(start, right);
        return new Split(left.number, right.number, start);
    }

    int find(int meter) {
        return covering(meter).number;
    }

    List<Integer> scan(int low, int high) {
        List<Integer> numbers = new ArrayList<>();
        for (Partition p : byStart.subMap(byStart.floorKey(low), true, high, true).values()) numbers.add(p.number);
        return numbers;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Ranges ranges = new Ranges(Integer.parseInt(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int meter = Integer.parseInt(w[1]);
            if (w[0].equals("add")) {
                Split s = ranges.add(meter);
                if (s != null) out.append("split " + s.from() + " " + s.to() + " " + s.start() + "\n");
            } else if (w[0].equals("find")) {
                out.append(meter + " " + ranges.find(meter) + "\n");
            } else {
                out.append("scan");
                for (int number : ranges.scan(meter, Integer.parseInt(w[2]))) out.append(" ").append(number);
                out.append("\n");
            }
        }
        System.out.print(out);
    }
}
