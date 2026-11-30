import java.io.*;
import java.util.*;

public class Main {
    record Event(int start, int end, String name) {
        long length() { return (long) end - start; }   // up to 4 * 10^9: needs long
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Event[] ev = new Event[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int start = Integer.parseInt(st.nextToken());
            int end = Integer.parseInt(st.nextToken());
            String name = st.nextToken();
            ev[i] = new Event(start, end, name);   // viz: read
        }
        // Integer.compare and Long.compare never subtract, so they cannot overflow. Each level returns
        // its own sign and falls through only on 0: a consistent total order, which is what sort needs.
        Arrays.sort(ev, (a, b) -> {
            if (a.start() != b.start()) return Integer.compare(a.start(), b.start());
            if (a.length() != b.length()) return Long.compare(a.length(), b.length());
            return a.name().compareTo(b.name());
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (Event e : ev) {
            out.append(e.name()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
