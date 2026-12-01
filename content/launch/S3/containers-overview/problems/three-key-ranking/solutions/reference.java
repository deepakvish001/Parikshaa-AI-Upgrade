import java.io.*;
import java.util.*;

public class Main {
    // 1 record per team. compareTo is the ranking: more solved first, then less penalty, then
    // the name in dictionary order. Integer.compare(o.solved, solved) has the 2 sides swapped,
    // which is what makes the solved order go from high to low.
    record Team(int solved, int penalty, String name) implements Comparable<Team> {
        public int compareTo(Team o) {
            if (solved != o.solved) return Integer.compare(o.solved, solved);
            if (penalty != o.penalty) return Integer.compare(penalty, o.penalty);
            return name.compareTo(o.name);
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        Team[] teams = new Team[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            int solved = Integer.parseInt(st.nextToken());
            int penalty = Integer.parseInt(st.nextToken());
            String name = st.nextToken();
            teams[i] = new Team(solved, penalty, name);   // viz: read
        }
        Arrays.sort(teams);   // viz: sort
        StringBuilder out = new StringBuilder();
        for (Team t : teams) {
            out.append(t.name()).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
