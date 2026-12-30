import java.io.*;
import java.util.*;

/** A dish, and how many edits of each phone this version knows of. */
record Version(String dish, List<Integer> counts) {}

class Phone {
    private final int me, p;
    private List<Version> versions = new ArrayList<>();

    Phone(int me, int p) {
        this.me = me;
        this.p = p;
    }

    void edit(String dish) {
        List<Integer> counts = new ArrayList<>(Collections.nCopies(p, 0));
        for (Version known : versions) {
            for (int i = 0; i < p; i++) counts.set(i, Math.max(counts.get(i), known.counts().get(i)));
        }
        counts.set(me, counts.get(me) + 1);
        versions = List.of(new Version(dish, counts));
    }

    private boolean older(Version a, Version b) {
        for (int i = 0; i < p; i++) {
            if (a.counts().get(i) > b.counts().get(i)) return false;
        }
        return !a.counts().equals(b.counts());
    }

    void receive(List<Version> received) {
        Set<Version> both = new LinkedHashSet<>(versions);
        both.addAll(received);
        versions = new ArrayList<>();
        for (Version version : both) {
            if (both.stream().noneMatch(other -> older(version, other))) versions.add(version);
        }
    }

    List<Version> held() {
        return versions;
    }
}

// ---- The program around your class. ----
public class Main {
    static List<Version> copy(List<Version> versions) {
        List<Version> out = new ArrayList<>();
        for (Version v : versions) out.add(new Version(v.dish(), new ArrayList<>(v.counts())));
        return out;
    }

    static int byCounts(Version a, Version b) {
        for (int i = 0; i < a.counts().size(); i++) {
            int order = a.counts().get(i).compareTo(b.counts().get(i));
            if (order != 0) return order;
        }
        return a.dish().compareTo(b.dish());
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int p = Integer.parseInt(in.readLine().trim());
        List<Phone> phones = new ArrayList<>();
        for (int i = 0; i < p; i++) phones.add(new Phone(i, p));
        Map<String, List<Version>> messages = new HashMap<>();
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            Phone phone = phones.get(Integer.parseInt(w[1]));
            if (w[0].equals("send")) {
                messages.put(w[2], copy(phone.held()));
                continue;
            }
            if (w[0].equals("edit")) phone.edit(w[2]);
            else phone.receive(copy(messages.get(w[2])));
            List<Version> rows = copy(phone.held());
            rows.sort(Main::byCounts);
            StringJoiner line = new StringJoiner(" | ").setEmptyValue("nothing");
            for (Version v : rows) line.add(v.dish() + " " + v.counts().toString().replaceAll("[\\[\\] ]", ""));
            out.append(w[1]).append(" ").append(line).append("\n");
        }
        System.out.print(out);
    }
}
