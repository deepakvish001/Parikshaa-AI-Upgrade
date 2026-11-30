import java.io.*;
import java.util.*;

public class Main {
    static class Team {
        String name;
        long w, g;
    }

    // Bug: returns the difference of the 2 cross products, cast to int. The products are right
    // (long), but the difference can be up to 10^18 and the cast keeps only its low 32 bits, so
    // the sign of the answer is often wrong.
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Team[] teams = new Team[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            teams[i] = new Team();
            teams[i].name = st.nextToken();
            teams[i].w = Long.parseLong(st.nextToken());
            teams[i].g = Long.parseLong(st.nextToken());
        }
        Arrays.sort(teams, (a, b) -> {
            long d = b.w * a.g - a.w * b.g;
            if (d != 0) return (int) d;
            if (a.g != b.g) return Long.compare(b.g, a.g);
            return a.name.compareTo(b.name);
        });
        StringBuilder out = new StringBuilder();
        for (Team t : teams) out.append(t.name).append('\n');
        System.out.print(out);
    }
}
