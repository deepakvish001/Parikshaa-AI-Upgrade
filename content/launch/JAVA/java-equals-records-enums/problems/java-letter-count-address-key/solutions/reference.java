import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Map<Address, Integer> waiting = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int type = in.nextInt();
            int area = in.nextInt();
            Address door = new Address(area, in.nextInt());
            if (type == 1) {
                out.append(waiting.merge(door, 1, Integer::sum)).append('\n');
            } else if (type == 2) {
                out.append(waiting.getOrDefault(door, 0)).append('\n');
            } else {
                Integer taken = waiting.remove(door);
                out.append(taken == null ? 0 : taken.intValue()).append('\n');
            }
        }
        out.append(waiting.size()).append('\n');
        System.out.print(out);
    }
}

class Address {
    private final int area;
    private final int house;

    Address(int area, int house) {
        this.area = area;
        this.house = house;
    }

    @Override
    public boolean equals(Object other) {
        if (!(other instanceof Address)) return false;
        Address a = (Address) other;
        return area == a.area && house == a.house;
    }

    @Override
    public int hashCode() {
        return 31 * area + house;
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
