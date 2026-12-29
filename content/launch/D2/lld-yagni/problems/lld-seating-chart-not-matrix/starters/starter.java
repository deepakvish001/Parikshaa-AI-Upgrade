import java.io.*;
import java.util.*;

class Matrix<T> {
    private final List<List<T>> cells = new ArrayList<>();
    private final int cols;

    Matrix(int rows, int cols, T empty) {
        this.cols = cols;
        for (int r = 0; r < rows; r++) cells.add(new ArrayList<>(Collections.nCopies(cols, empty)));
    }

    int rows() { return cells.size(); }

    int cols() { return cols; }

    T get(int r, int c) { return cells.get(r).get(c); }

    void set(int r, int c, T value) { cells.get(r).set(c, value); }

    void fill(T value) {
        for (List<T> row : cells) Collections.fill(row, value);
    }

    void swapRows(int a, int b) { Collections.swap(cells, a, b); }

    Matrix<T> transposed() {
        Matrix<T> turned = new Matrix<>(cols, rows(), null);
        for (int r = 0; r < rows(); r++) {
            for (int c = 0; c < cols; c++) turned.set(c, r, get(r, c));
        }
        return turned;
    }
}

class SeatingChart {
    // TODO: one seat for each person, and halls of a million rows
    private final Matrix<String> seats;

    SeatingChart(int rows, int places) { seats = new Matrix<>(rows, places, ""); }

    String seat(String name, int row, int place) {
        if (row > seats.rows() || place > seats.cols()) return "outside";
        String there = seats.get(row - 1, place - 1);
        if (!there.isEmpty() && !there.equals(name)) return "taken";
        seats.set(row - 1, place - 1, name);
        return "ok";
    }

    String placeOf(String name) {
        for (int r = 0; r < seats.rows(); r++) {
            for (int c = 0; c < seats.cols(); c++) {
                if (seats.get(r, c).equals(name)) return (r + 1) + "-" + (c + 1);
            }
        }
        return "none";
    }

    boolean leave(String name) {
        for (int r = 0; r < seats.rows(); r++) {
            for (int c = 0; c < seats.cols(); c++) {
                if (seats.get(r, c).equals(name)) {
                    seats.set(r, c, "");
                    return true;
                }
            }
        }
        return false;
    }

    List<String> row(int row) {
        List<String> names = new ArrayList<>();
        if (row > seats.rows()) return names;
        for (int c = 0; c < seats.cols(); c++) {
            if (!seats.get(row - 1, c).isEmpty()) names.add(seats.get(row - 1, c));
        }
        return names;
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, SeatingChart> halls = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), id = in.next();
            SeatingChart hall = halls.get(id);
            switch (command) {
                case "hall" -> halls.put(id, new SeatingChart(in.nextInt(), in.nextInt()));
                case "seat" -> out.append(hall.seat(in.next(), in.nextInt(), in.nextInt())).append('\n');
                case "where" -> out.append(hall.placeOf(in.next())).append('\n');
                case "leave" -> out.append(hall.leave(in.next()) ? "yes\n" : "no\n");
                default -> {
                    List<String> names = hall.row(in.nextInt());
                    out.append(names.isEmpty() ? "-" : String.join(" ", names)).append('\n');
                    names.clear();
                }
            }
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
