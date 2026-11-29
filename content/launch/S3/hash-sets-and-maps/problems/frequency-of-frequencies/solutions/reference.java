import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in);
        // Level 1: id -> how many times it was issued.
        HashMap<Integer, Integer> cnt = new HashMap<>(2 * n + 16);
        for (int i = 0; i < n; i++) cnt.merge(nextInt(in), 1, Integer::sum);
        // Level 2: count -> how many different ids have it. A TreeMap keeps its keys sorted;
        // a HashMap's order is not defined, so it must never decide the print order.
        TreeMap<Integer, Integer> fof = new TreeMap<>();
        for (int c : cnt.values()) {
            fof.merge(c, 1, Integer::sum);   // viz: tally
        }
        StringBuilder out = new StringBuilder();
        for (Map.Entry<Integer, Integer> e : fof.entrySet()) {
            out.append(e.getKey()).append(' ').append(e.getValue()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }

    static int nextInt(DataInputStream in) throws IOException {
        int b = in.read();
        while (b < '0' || b > '9') b = in.read();
        int value = 0;
        while (b >= '0' && b <= '9') {
            value = value * 10 + (b - '0');
            b = in.read();
        }
        return value;
    }
}
