import java.io.*;
import java.util.*;

/** Asks the database: the office's name, or null. */
interface Finder {
    String find(int pin);
}

class PinDesk {
    /** Given: the 3 bits that belong to a PIN code; some may be the same. */
    static int[] spots(int pin, int size) {
        return new int[] {pin % size, pin / 7 % size, pin % 1000 * 13 % size};
    }

    PinDesk(List<Integer> pins, int size, int life, int limit, Finder finder) {
        // TODO: the bits, the marks and the settings; finder.find(pin) asks the database
    }

    String look(int now, int pin) {
        return null;
    }

    void opened(int pin) {
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        Map<Integer, String> offices = new LinkedHashMap<>();
        List<String[]> rows = new ArrayList<>();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("have")) offices.put(Integer.parseInt(w[1]), w[2]);
            else rows.add(w);
        }
        List<Integer> asked = new ArrayList<>();
        Finder finder = pin -> {
            asked.add(pin);
            return offices.get(pin);
        };
        PinDesk desk = new PinDesk(new ArrayList<>(offices.keySet()), Integer.parseInt(s[0]), Integer.parseInt(s[1]), Integer.parseInt(s[2]), finder);
        StringBuilder out = new StringBuilder();
        for (String[] w : rows) {
            int now = Integer.parseInt(w[1]), pin = Integer.parseInt(w[2]);
            if (w[0].equals("open")) {
                offices.put(pin, w[3]);
                desk.opened(pin);
            } else if (w[0].equals("close")) {
                offices.remove(pin);
            } else {
                asked.clear();
                String office = desk.look(now, pin);
                out.append(pin).append(' ').append(office == null ? "unknown" : office).append(' ').append(asked.size()).append('\n');
            }
        }
        System.out.print(out);
    }
}
