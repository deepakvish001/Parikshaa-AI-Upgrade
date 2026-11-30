import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        // 1 run = int[] {value, count}. A record would be immutable, and the count must grow,
        // so a 2-slot int array is the simplest mutable pair. Runs are only added at the end: ArrayList.
        ArrayList<int[]> runs = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            int v = readInt(in);
            if (!runs.isEmpty() && runs.get(runs.size() - 1)[0] == v) {
                runs.get(runs.size() - 1)[1]++;   // viz: grow
            } else {
                runs.add(new int[] {v, 1});   // viz: new
            }
        }
        StringBuilder values = new StringBuilder();
        StringBuilder counts = new StringBuilder();
        for (int[] run : runs) {
            values.append(run[0]).append(' ');
            counts.append(run[1]).append(' ');
        }
        values.setCharAt(values.length() - 1, '\n');
        counts.setCharAt(counts.length() - 1, '\n');
        System.out.print(values.append(counts));
    }

    // Reads one whole number (all numbers here are positive).
    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
