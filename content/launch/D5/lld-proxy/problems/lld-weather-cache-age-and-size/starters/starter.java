import java.io.*;
import java.util.*;

interface Weather {
    String report(String city);
}

interface Clock {
    int now();
}

class CachedWeather implements Weather {
    CachedWeather(Weather real, Clock clock, int maxAge, int maxSize) {} // TODO

    public String report(String city) { return ""; }

    boolean forget(String city) { return false; }

    List<String> cities() { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Minutes implements Clock {
    int minute = 0;

    public int now() { return minute; }
}

class Station implements Weather {
    boolean works = true;
    final Map<String, Integer> degrees = new HashMap<>();
    final List<String> log = new ArrayList<>();

    public String report(String city) {
        log.add(city);
        return works ? city + ":" + degrees.getOrDefault(city, 0) : "down";
    }
}

public class Main {
    static String join(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Minutes clock = new Minutes();
        Station station = new Station();
        Map<String, CachedWeather> caches = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "cache" -> caches.put(in.next(), new CachedWeather(station, clock, in.nextInt(), in.nextInt()));
                case "ask" -> out.append(caches.get(in.next()).report(in.next())).append('\n');
                case "forget" -> out.append(caches.get(in.next()).forget(in.next()) ? "yes" : "no").append('\n');
                case "cities" -> out.append(join(caches.get(in.next()).cities())).append('\n');
                case "temp" -> station.degrees.put(in.next(), in.nextInt());
                case "tick" -> clock.minute += in.nextInt();
                case "down" -> station.works = false;
                case "up" -> station.works = true;
                default -> {
                    out.append(join(station.log)).append('\n');
                    station.log.clear();
                }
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
