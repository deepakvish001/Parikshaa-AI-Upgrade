import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        SlotBook[] books = { new SlotBook(), new SlotBook() };
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            SlotBook book = books[in.nextInt() - 1];
            String cmd = in.next();
            int slot = in.nextInt();
            if (cmd.equals("book")) out.append(book.book(slot, in.next()));
            else if (cmd.equals("who")) out.append(book.who(slot));
            else out.append(book.cancel(slot));
            out.append(' ').append(book.taken()).append('\n');
        }
        System.out.print(out);
    }
}

class SlotBook {
    private final Map<Integer, String> holder = new HashMap<>();

    String book(int slot, String name) {
        holder.putIfAbsent(slot, name);
        return holder.get(slot);
    }

    String who(int slot) {
        return holder.getOrDefault(slot, "free");
    }

    boolean cancel(int slot) {
        if (!holder.containsKey(slot) || holder.get(slot).equals("free")) return false;
        holder.put(slot, "free");
        return true;
    }

    int taken() {
        return holder.size();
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
