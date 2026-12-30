import java.io.*;
import java.util.*;

/** How many points, and their sum. */
record Total(int count, long sum) {}

class Store {
    private record Point(int at, int value) {}

    /** One block of one series; a shrunk block has no list of points. */
    private static class Block {
        int count = 0;
        long sum = 0;
        List<Point> points = new ArrayList<>();
    }

    private final int size, most;
    private final Map<String, TreeMap<Integer, Block>> series = new HashMap<>(); // name -> its blocks by number
    private int openFrom = 0; // the first block that is not shrunk

    Store(int size, int most) {
        this.size = size;
        this.most = most;
    }

    boolean add(String name, int at, int value) {
        int number = at / size;
        if (number < openFrom || (!series.containsKey(name) && series.size() >= most)) return false;
        Block block = series.computeIfAbsent(name, n -> new TreeMap<>()).computeIfAbsent(number, b -> new Block());
        block.count++;
        block.sum += value;
        block.points.add(new Point(at, value));
        return true;
    }

    int shrink(int before) {
        openFrom = Math.max(openFrom, before / size);
        int held = 0;
        for (TreeMap<Integer, Block> blocks : series.values()) {
            for (Block block : blocks.headMap(openFrom).values()) {
                block.points = null;
                held++;
            }
            for (Block block : blocks.tailMap(openFrom).values()) held += block.points.size();
        }
        return held;
    }

    Total total(String name, int start, int end) {
        int count = 0;
        long sum = 0;
        if (!series.containsKey(name)) return new Total(0, 0);
        // Only the blocks that the range touches.
        for (var entry : series.get(name).subMap(start / size, true, end / size, true).entrySet()) {
            int first = entry.getKey() * size;
            Block block = entry.getValue();
            boolean whole = start <= first && (block.points == null ? first < end : first + size <= end);
            if (whole) {
                count += block.count;
                sum += block.sum;
            } else if (block.points != null) {
                for (Point point : block.points) {
                    if (point.at < start || point.at >= end) continue;
                    count++;
                    sum += point.value;
                }
            }
        }
        return new Total(count, sum);
    }

    boolean alarm(String name, int limit, int minutes, int now) {
        for (int minute = now / 60 - minutes; minute < now / 60; minute++) {
            Total t = total(name, 60 * minute, 60 * minute + 60);
            if (t.count() == 0 || t.sum() <= (long) limit * t.count()) return false;
        }
        return true;
    }
}

// ---- The program around your class. ----
public class Main {
    static int num(String word) {
        return Integer.parseInt(word);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = num(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Store store = new Store(num(s[0]), num(s[1]));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "add" -> out.append(store.add(w[1], num(w[2]), num(w[3])) ? "stored" : "refused");
                case "shrink" -> out.append(store.shrink(num(w[1])));
                case "total" -> {
                    Total t = store.total(w[1], num(w[2]), num(w[3]));
                    out.append(t.count()).append(" ").append(t.sum());
                }
                default -> out.append(store.alarm(w[1], num(w[2]), num(w[3]), num(w[4])) ? "ring" : "quiet");
            }
            out.append("\n");
        }
        System.out.print(out);
    }
}
