import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        // TreeMap start -> end of every accepted booking. ceilingEntry(l) is the first booking
        // starting at or after l, lowerEntry(l) the last one starting before l; both are null
        // when there is none. Accepted bookings never overlap, so only these 2 can clash.
        TreeMap<Integer, Integer> booked = new TreeMap<>();
        StringBuilder out = new StringBuilder();
        for (int j = 0; j < n; j++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int l = Integer.parseInt(st.nextToken());
            int r = Integer.parseInt(st.nextToken());
            Map.Entry<Integer, Integer> next = booked.ceilingEntry(l);
            Map.Entry<Integer, Integer> before = booked.lowerEntry(l);
            boolean clash = (next != null && next.getKey() < r) || (before != null && before.getValue() > l);
            if (clash) {
                out.append("REJECT\n");                                        // viz: reject
            } else {
                booked.put(l, r);
                out.append("ACCEPT\n");                                        // viz: accept
            }
        }
        System.out.print(out);
    }
}
