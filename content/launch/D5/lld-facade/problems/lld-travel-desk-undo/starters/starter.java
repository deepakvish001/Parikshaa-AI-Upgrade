import java.io.*;
import java.util.*;

class Trains {
    int free = 0;
    private int last = 100;
    private final Map<Integer, Integer> tickets = new HashMap<>();

    int book(int people) {
        if (people > free) {
            System.out.println("train no");
            return 0;
        }
        free -= people;
        tickets.put(++last, people);
        System.out.println("train " + last + " for " + people);
        return last;
    }

    void cancel(int ticket) {
        free += tickets.getOrDefault(ticket, 0);
        System.out.println("train " + ticket + " back");
    }
}

class Hotel {
    int free = 0;
    private int last = 200;
    private final Map<Integer, Integer> keys = new HashMap<>();

    int reserve(int rooms) {
        if (rooms > free) {
            System.out.println("room no");
            return 0;
        }
        free -= rooms;
        keys.put(++last, rooms);
        System.out.println("room " + last + " for " + rooms);
        return last;
    }

    void release(int key) {
        free += keys.getOrDefault(key, 0);
        System.out.println("room " + key + " back");
    }
}

class Cabs {
    int free = 0;
    private int last = 300;

    int send() {
        if (free == 0) {
            System.out.println("cab no");
            return 0;
        }
        free--;
        System.out.println("cab " + ++last);
        return last;
    }

    void callOff(int cab) {
        free++;
        System.out.println("cab " + cab + " back");
    }
}

class TravelDesk {
    TravelDesk(Trains trains, Hotel hotel, Cabs cabs) {} // TODO

    String book(int people) { return ""; }

    boolean cancel(int trip) { return false; }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        Trains trains = new Trains();
        Hotel hotel = new Hotel();
        Cabs cabs = new Cabs();
        Map<String, TravelDesk> desks = new HashMap<>();
        for (String name : List.of("a", "b")) desks.put(name, new TravelDesk(trains, hotel, cabs));
        for (int q = in.nextInt(); q > 0; q--) {
            switch (in.next()) {
                case "stock" -> {
                    trains.free += in.nextInt();
                    hotel.free += in.nextInt();
                    cabs.free += in.nextInt();
                }
                case "trip" -> System.out.println(desks.get(in.next()).book(in.nextInt()));
                case "cancel" -> System.out.println(desks.get(in.next()).cancel(in.nextInt()) ? "cancelled" : "refused");
                default -> System.out.println(trains.free + " " + hotel.free + " " + cabs.free);
            }
        }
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
