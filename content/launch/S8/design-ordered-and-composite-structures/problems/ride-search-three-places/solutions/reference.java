import java.io.*;
import java.util.*;

public class Main {
    static class RideSearch {
        private final HashMap<String, Integer> rides = new HashMap<>();
        private final HashMap<String, ArrayList<String>> best = new HashMap<>();

        int ride(String place) {
            int total = rides.merge(place, 1, Integer::sum);
            for (int end = 1; end <= place.length(); end++) {
                ArrayList<String> top = best.computeIfAbsent(place.substring(0, end), k -> new ArrayList<>(4));
                top.remove(place);
                int at = 0;
                while (at < top.size() && rides.get(top.get(at)) > total) at++;
                top.add(at, place);
                if (top.size() > 3) top.remove(3);
            }
            return total;  // viz: ride
        }

        List<String> suggest(String prefix) {
            List<String> found = best.containsKey(prefix) ? best.get(prefix) : new ArrayList<>();
            return found;  // viz: ask
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        RideSearch search = new RideSearch();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            String word = in.next();
            if (op.equals("R")) {
                out.append(search.ride(word)).append('\n');
            } else {
                List<String> found = search.suggest(word);
                out.append(found.isEmpty() ? "-" : String.join(" ", found)).append('\n');
            }
        }
        System.out.print(out);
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
