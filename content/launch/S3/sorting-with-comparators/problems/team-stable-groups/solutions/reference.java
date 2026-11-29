import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in), 1 << 16);
        int n = Integer.parseInt(br.readLine().trim());
        String[] name = new String[n];
        String[] team = new String[n];
        int[] rating = new int[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            name[i] = st.nextToken();
            team[i] = st.nextToken();
            rating[i] = Integer.parseInt(st.nextToken());
        }
        // Sort 1: by team, then input position. The first player of each run is the team's first player.
        Integer[] byTeam = new Integer[n];
        for (int i = 0; i < n; i++) byTeam[i] = i;
        Arrays.sort(byTeam, (a, b) -> {
            int c = team[a].compareTo(team[b]);
            return c != 0 ? c : Integer.compare(a, b);
        });
        int[] first = new int[n];
        int start = 0;
        for (int k = 0; k < n; k++) {
            int i = byTeam[k];
            if (k == 0 || !team[i].equals(team[byTeam[k - 1]])) start = i;
            first[i] = start;   // viz: group
        }
        // Sort 2: Arrays.sort on objects is stable, so players with the same team and the same
        // rating keep their input order. Integer.compare(rating[b], rating[a]) puts big first.
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> {
            if (first[a] != first[b]) return Integer.compare(first[a], first[b]);
            return Integer.compare(rating[b], rating[a]);
        });   // viz: sort
        StringBuilder out = new StringBuilder();
        for (int i : order) {
            out.append(name[i]).append('\n');   // viz: emit
        }
        System.out.print(out);
    }
}
