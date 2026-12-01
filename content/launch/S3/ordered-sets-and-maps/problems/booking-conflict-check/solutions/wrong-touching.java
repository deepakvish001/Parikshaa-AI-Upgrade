import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        // Bug: treats touching bookings as a clash (<= and >= instead of < and >). [20, 30)
        // only touches [10, 20) at 20, which is allowed, but this code rejects it.
        TreeMap<Integer, Integer> booked = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n; j++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int l = Integer.parseInt(st.nextToken());
            int r = Integer.parseInt(st.nextToken());
            Map.Entry<Integer, Integer> next = booked.ceilingEntry(l);
            Map.Entry<Integer, Integer> before = booked.lowerEntry(l);
            boolean clash = (next != null && next.getKey() <= r) || (before != null && before.getValue() >= l);
            if (clash) {
                out.append("REJECT\n");
            } else {
                booked.put(l, r);
                out.append("ACCEPT\n");
            }
        }
        System.out.print(out);
    }
}
