import java.io.*;
import java.util.*;

public class Main {
    // Bug: compareTo stops after solved and penalty. Teams that tie on both stay in input
    // order (Arrays.sort on objects is stable) instead of going by name.
    record Team(int solved, int penalty, String name) implements Comparable<Team> {
        public int compareTo(Team o) {
            if (solved != o.solved) return Integer.compare(o.solved, solved);
            return Integer.compare(penalty, o.penalty);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Team[] teams = new Team[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            teams[i] = new Team(Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()), st.nextToken());
        }
        Arrays.sort(teams);
        StringBuilder out = new StringBuilder();
        for (Team t : teams) out.append(t.name()).append('\n');
        System.out.print(out);
    }
}
