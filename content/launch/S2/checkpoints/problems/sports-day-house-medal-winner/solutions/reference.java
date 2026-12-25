import java.io.*;
import java.util.*;

public class Main {
    static class House {
        String name;
        int gold, silver, bronze;
    }

    static boolean better(House a, House b) {
        if (a.gold != b.gold) return a.gold > b.gold;
        if (a.silver != b.silver) return a.silver > b.silver;
        return a.bronze > b.bronze;
    }

    static String winningHouse(House[] houses) {
        int best = 0;
        for (int i = 1; i < houses.length; i++) {
            if (better(houses[i], houses[best])) best = i;  // viz: house
        }
        return houses[best].name;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        House[] houses = new House[in.nextInt()];
        for (int i = 0; i < houses.length; i++) {
            House h = new House();
            h.name = in.next();
            h.gold = in.nextInt();
            h.silver = in.nextInt();
            h.bronze = in.nextInt();
            houses[i] = h;
        }
        System.out.println(winningHouse(houses));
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
