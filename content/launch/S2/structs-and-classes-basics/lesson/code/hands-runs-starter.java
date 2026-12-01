import java.io.*;
import java.util.*;

public class Main {
    static class Player {
        String name;
        int runs;

        Player(String name, int runs) {
            this.name = name;
            this.runs = runs;
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        Player[] team = new Player[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            String name = st.nextToken();
            int runs = Integer.parseInt(st.nextToken());
            // TODO: create the Player object for slot i.
        }
        long total = 0;
        // TODO: add up the runs of every player.
        System.out.println(total);
    }
}
