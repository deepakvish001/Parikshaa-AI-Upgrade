import java.io.*;
import java.util.*;

/** One of the filter's hash functions. */
interface Hash {
    int placeOf(int parcel);
}

class ParcelFilter {
    private final List<Hash> hashes;
    private final BitSet marks;

    ParcelFilter(int places, List<Hash> hashes) {
        this.hashes = hashes;
        this.marks = new BitSet(places);
    }

    void add(int parcel) {
        for (Hash hash : hashes) marks.set(hash.placeOf(parcel));
    }

    boolean maybe(int parcel) {
        for (Hash hash : hashes) if (!marks.get(hash.placeOf(parcel))) return false;
        return true;
    }

    int marked() {
        return marks.cardinality();
    }

    void rebuild(List<Integer> parcels) {
        marks.clear();
        for (int parcel : parcels) add(parcel);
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
