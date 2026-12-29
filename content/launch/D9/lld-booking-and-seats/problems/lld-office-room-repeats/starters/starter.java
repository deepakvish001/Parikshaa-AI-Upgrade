import java.io.*;
import java.util.*;

interface Repeat {
    List<Integer> days(int first);
}

class Once implements Repeat {
    public List<Integer> days(int first) { return new ArrayList<>(); }
}

class Every implements Repeat {
    Every(int gap, int times) {} // TODO

    public List<Integer> days(int first) { return new ArrayList<>(); }
}

class RoomBooker {
    boolean addRoom(String room) { return false; }

    int book(String room, Repeat repeat, int first, int start, int end) { return 0; }

    boolean skipDay(int number, int day) { return false; }

    int cancel(int number) { return 0; }

    List<String> busy(String room, int day) { return new ArrayList<>(); }

    List<String> free(int day, int start, int end) { return new ArrayList<>(); }
}

// ---- The program around your classes. ----
class Rota implements Repeat {
    final List<Integer> offsets = new ArrayList<>(), list = new ArrayList<>();

    public List<Integer> days(int first) {
        list.clear();
        for (int d : offsets) list.add(first + d);
        return list;
    }
}

public class Main {
    static String show(boolean b) { return b ? "yes" : "no"; }

    static String show(List<String> list) { return list.isEmpty() ? "-" : String.join(" ", list); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        RoomBooker desk = new RoomBooker();
        Rota rota = new Rota();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            switch (name) {
                case "room" -> out.append(show(desk.addRoom(in.next())));
                case "skip" -> out.append(show(desk.skipDay(in.nextInt(), in.nextInt())));
                case "cancel" -> out.append(desk.cancel(in.nextInt()));
                case "busy" -> out.append(show(desk.busy(in.next(), in.nextInt())));
                case "free" -> out.append(show(desk.free(in.nextInt(), in.nextInt(), in.nextInt())));
                default -> {
                    String room = in.next();
                    int first = in.nextInt(), start = in.nextInt(), end = in.nextInt();
                    Repeat repeat = rota;
                    if (name.equals("once")) repeat = new Once();
                    else if (name.equals("every")) repeat = new Every(in.nextInt(), in.nextInt());
                    else {
                        rota.offsets.clear();
                        for (int k = in.nextInt(); k > 0; k--) rota.offsets.add(in.nextInt());
                    }
                    out.append(desk.book(room, repeat, first, start, end));
                }
            }
            out.append('\n');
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
