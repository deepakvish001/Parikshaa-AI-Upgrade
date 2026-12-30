import java.io.*;
import java.util.*;

class PdfShelf {
    PdfShelf(long budget) {
        // TODO: the budget, the PDFs, and the bytes in use
    }

    String get(String name) {
        return null;
    }

    List<String> put(String name, long size, String copy) {
        return List.of();
    }

    long used() {
        return 0;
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
