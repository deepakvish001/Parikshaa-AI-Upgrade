import java.io.*;
import java.util.*;

/** An offer of a ride to a driver; driver 0 says that nobody was found. */
record Offer(int ride, int driver) {}

class Matcher {
    private record Place(int x, int y, int when) {}
    private record Cell(int column, int row) {}

    private final int reach, wait, fresh;
    private final Map<Integer, Place> places = new HashMap<>();
    private final Map<Cell, Set<Integer>> cells = new HashMap<>(); // the drivers standing in each
    private final Map<Integer, Place> pickups = new HashMap<>();
    private final Map<Integer, Set<Integer>> asked = new HashMap<>(); // ride -> every driver it was offered to
    private final Map<Integer, Integer> open = new HashMap<>(); // ride -> the driver who has its open offer
    private final Set<Integer> engaged = new HashSet<>(); // drivers with an open offer or a rider
    private final Set<Integer> riding = new HashSet<>();
    private final Map<Integer, List<Offer>> made = new HashMap<>(); // second -> the offers made in it

    Matcher(int reach, int wait, int fresh) {
        this.reach = reach;
        this.wait = wait;
        this.fresh = fresh;
    }

    private Cell cell(Place p) {
        return new Cell(p.x / reach, p.y / reach);
    }

    void at(int now, int driver, int x, int y) {
        Place place = new Place(x, y, now);
        Place old = places.put(driver, place);
        if (old != null) cells.get(cell(old)).remove(driver);
        cells.computeIfAbsent(cell(place), c -> new HashSet<>()).add(driver);
    }

    /** The one search: nine cells hold everyone within reach. 0 when nobody fits. */
    private int nearest(int now, int ride) {
        Place pickup = pickups.get(ride);
        Cell middle = cell(pickup);
        int best = 0;
        long shortest = (long) reach * reach;
        for (int c = middle.column - 1; c <= middle.column + 1; c++) {
            for (int r = middle.row - 1; r <= middle.row + 1; r++) {
                for (int driver : cells.getOrDefault(new Cell(c, r), Set.of())) {
                    Place p = places.get(driver);
                    if (engaged.contains(driver) || asked.get(ride).contains(driver) || now - p.when > fresh) continue;
                    long dx = p.x - pickup.x, dy = p.y - pickup.y, gap = dx * dx + dy * dy;
                    if (gap < shortest || (gap == shortest && (best == 0 || driver < best))) {
                        best = driver;
                        shortest = gap;
                    }
                }
            }
        }
        return best;
    }

    private Offer offer(int now, int ride) {
        Offer offer = new Offer(ride, nearest(now, ride));
        if (offer.driver() != 0) {
            open.put(ride, offer.driver());
            engaged.add(offer.driver());
            asked.get(ride).add(offer.driver());
            made.computeIfAbsent(now, t -> new ArrayList<>()).add(offer);
        }
        return offer;
    }

    private boolean isOpen(int ride, int driver) {
        return open.getOrDefault(ride, 0) == driver;
    }

    List<Offer> ask(int now, int ride, int x, int y) {
        pickups.put(ride, new Place(x, y, now));
        asked.put(ride, new HashSet<>());
        return List.of(offer(now, ride));
    }

    boolean yes(int now, int driver, int ride) {
        if (!isOpen(ride, driver)) return false;
        open.remove(ride);
        riding.add(driver);
        return true;
    }

    List<Offer> no(int now, int driver, int ride) {
        if (!isOpen(ride, driver)) return List.of();
        engaged.remove(open.remove(ride));
        return List.of(offer(now, ride));
    }

    void done(int now, int driver) {
        if (riding.remove(driver)) engaged.remove(driver);
    }

    List<Offer> tick(int now) {
        List<Offer> old = made.remove(now - wait);
        if (old == null) return List.of();
        List<Integer> ended = new ArrayList<>();
        for (Offer o : old) if (isOpen(o.ride(), o.driver())) ended.add(o.ride());
        Collections.sort(ended);
        for (int ride : ended) engaged.remove(open.remove(ride));
        List<Offer> offers = new ArrayList<>();
        for (int ride : ended) offers.add(offer(now, ride));
        return offers;
    }
}

// ---- The program around your class. ----
public class Main {
    static final StringBuilder out = new StringBuilder();

    static void show(int now, List<Offer> offers) {
        for (Offer o : offers) {
            out.append(now).append(' ').append(o.ride()).append(o.driver() == 0 ? " nobody" : " offered " + o.driver()).append('\n');
        }
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Matcher matcher = new Matcher(Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]));
        int clock = -1;
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int[] v = new int[w.length];
            for (int k = 1; k < w.length; k++) v[k] = Integer.parseInt(w[k]);
            int now = v[1];
            while (clock < now) {
                clock++;
                show(clock, matcher.tick(clock));
            }
            switch (w[0]) {
                case "at" -> matcher.at(now, v[2], v[3], v[4]);
                case "ask" -> show(now, matcher.ask(now, v[2], v[3], v[4]));
                case "no" -> show(now, matcher.no(now, v[2], v[3]));
                case "done" -> matcher.done(now, v[2]);
                default -> out.append(now).append(' ').append(v[3]).append(matcher.yes(now, v[2], v[3]) ? " taken " : " late ").append(v[2]).append('\n');
            }
        }
        System.out.print(out);
    }
}
