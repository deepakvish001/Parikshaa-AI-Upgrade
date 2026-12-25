import java.io.*;
import java.util.*;
import java.util.stream.*;

public class Main {
    static List<String> floorHobbies(List<List<String>> rooms) {
        return rooms.stream()
                .flatMap(List::stream)
                .distinct()
                .sorted()
                .collect(Collectors.toList());
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int r = in.nextInt();
        List<List<String>> rooms = new ArrayList<>();
        for (int i = 0; i < r; i++) {
            int c = in.nextInt();
            List<String> room = new ArrayList<>();
            for (int j = 0; j < c; j++) room.add(in.next());
            rooms.add(room);
        }
        List<String> all = floorHobbies(rooms);
        System.out.println(all.size());
        System.out.println(all.isEmpty() ? "NONE" : String.join(" ", all));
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
