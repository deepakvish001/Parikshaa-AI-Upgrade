import java.io.*;
import java.util.*;

/** One of the filter's hash functions. */
interface Hash {
    int placeOf(int parcel);
}

class ParcelFilter {
    ParcelFilter(int places, List<Hash> hashes) {
        // TODO: the marks, all off
    }

    void add(int parcel) {
    }

    boolean maybe(int parcel) {
        return true;
    }

    int marked() {
        return 0;
    }

    void rebuild(List<Integer> parcels) {
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int places = Integer.parseInt(s[0]), k = Integer.parseInt(s[1]);
        List<Hash> hashes = new ArrayList<>();
        for (int i = 0; i < k; i++) {
            String[] w = in.readLine().split(" ");
            long a = Long.parseLong(w[0]), b = Long.parseLong(w[1]);
            hashes.add(parcel -> (int) ((a * parcel + b) % places));
        }
        ParcelFilter guard = new ParcelFilter(places, hashes);
        TreeSet<Integer> file = new TreeSet<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1 + k; i < q; i++) {
            String[] w = in.readLine().split(" ");
            int parcel = w.length > 1 ? Integer.parseInt(w[1]) : 0;
            switch (w[0]) {
                case "clean" -> guard.rebuild(new ArrayList<>(file));
                case "marked" -> out.append(guard.marked()).append('\n');
                case "add" -> {
                    file.add(parcel);
                    guard.add(parcel);
                }
                case "gone" -> file.remove(parcel);
                default -> {
                    if (guard.maybe(parcel)) out.append(file.contains(parcel) ? "found\n" : "wasted read\n");
                    else out.append(file.contains(parcel) ? "lost\n" : "no read\n");
                }
            }
        }
        System.out.print(out);
    }
}
