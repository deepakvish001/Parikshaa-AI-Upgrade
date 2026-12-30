import java.io.*;
import java.util.*;

class PdfShelf {
    private record Pdf(long size, String copy) {}

    private final long budget;
    private final Map<String, Pdf> kept = new LinkedHashMap<>(16, 0.75f, true); // the oldest use first
    private long bytes = 0;

    PdfShelf(long budget) {
        this.budget = budget;
    }

    String get(String name) {
        Pdf pdf = kept.get(name);
        return pdf == null ? null : pdf.copy();
    }

    List<String> put(String name, long size, String copy) {
        if (kept.containsKey(name)) remove(name);
        List<String> evicted = new ArrayList<>();
        if (size > budget) return evicted;
        while (bytes + size > budget) {
            String oldest = kept.keySet().iterator().next();
            remove(oldest);
            evicted.add(oldest);
        }
        kept.put(name, new Pdf(size, copy));
        bytes += size;
        return evicted;
    }

    /** The only way out, so the sum of bytes always fits what is there. */
    private void remove(String name) {
        bytes -= kept.remove(name).size();
    }

    long used() {
        return bytes;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        PdfShelf shelf = new PdfShelf(Long.parseLong(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("put")) {
                List<String> evicted = shelf.put(w[1], Long.parseLong(w[2]), w[3]);
                out.append("evicted ").append(evicted.isEmpty() ? "nobody" : String.join(" ", evicted));
            } else if (w[0].equals("get")) {
                String copy = shelf.get(w[1]);
                out.append(copy == null ? "miss" : copy);
            } else {
                out.append(shelf.used());
            }
            out.append('\n');
        }
        System.out.print(out);
    }
}
