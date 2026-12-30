import java.io.*;
import java.util.*;

class UdhaarBook {
    UdhaarBook(Disk disk) {
        // TODO: read the disk, cut a torn record off, rebuild the memory
    }

    void add(int bill, String name, int amount) {
    }

    void done(int bill) {
    }

    int owes(String name) {
        return 0;
    }
}

// ---- The disk and the program around your class. ----
class Disk {
    private List<String> records = new ArrayList<>();
    private boolean fresh = false;

    void append(String record) {
        records.add(record);
        fresh = true;
    }

    List<String> read() {
        return new ArrayList<>(records);
    }

    void cut(int count) {
        records = new ArrayList<>(records.subList(0, Math.min(count, records.size())));
    }

    void powerCut(int keep) {
        if (fresh) {
            String last = records.remove(records.size() - 1);
            records.add(last.substring(0, Math.min(keep, last.length())));
        }
        fresh = false;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        Disk disk = new Disk();
        UdhaarBook book = new UdhaarBook(disk);
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String[] w = in.readLine().split(" ");
            switch (w[0]) {
                case "add" -> book.add(Integer.parseInt(w[1]), w[2], Integer.parseInt(w[3]));
                case "done" -> book.done(Integer.parseInt(w[1]));
                case "owes" -> out.append(book.owes(w[1])).append('\n');
                default -> {
                    disk.powerCut(Integer.parseInt(w[1]));
                    book = new UdhaarBook(disk);
                    out.append("restart ").append(disk.read().size()).append('\n');
                }
            }
        }
        System.out.print(out);
    }
}
