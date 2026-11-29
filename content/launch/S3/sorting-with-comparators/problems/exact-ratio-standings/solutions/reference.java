import java.io.*;
import java.util.*;

public class Main {
    record Team(String name, long w, long g) {}

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Team[] teams = new Team[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String name = st.nextToken();
            long w = Long.parseLong(st.nextToken());
            long g = Long.parseLong(st.nextToken());
            teams[i] = new Team(name, w, g);   // viz: read
        }
        // Long.compare(b.w * a.g, a.w * b.g) has the 2 sides swapped: the higher ratio first.
        // The fields are long, so each product (at most 10^18) is computed in 64 bits.
        Arrays.sort(teams, (a, b) -> {
            int c = Long.compare(b.w() * a.g(), a.w() * b.g());
            if (c != 0) return c;
            if (a.g() != b.g()) return Long.compare(b.g(), a.g());
            return a.name().compareTo(b.name());
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (Team t : teams) {
            out.append(t.name()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
