import java.io.*;
import java.util.*;

interface Formula {
    List<String> inputs();

    int compute(List<Integer> values);
}

interface CellWatcher {
    void changed(String cell, int value);
}

class Cell {
    final String name;
    int value = 0;
    List<Cell> inputs = new ArrayList<>();
    final List<Cell> users = new ArrayList<>();
    final List<CellWatcher> watchers = new ArrayList<>();
    private Formula formula;

    Cell(String name) { this.name = name; }

    void follow(Formula formula, List<Cell> inputs) {
        for (Cell cell : this.inputs) cell.users.remove(this);
        this.formula = formula;
        this.inputs = inputs;
        for (Cell cell : inputs) cell.users.add(this);
    }

    int compute() {
        List<Integer> values = new ArrayList<>();
        for (Cell cell : inputs) values.add(cell.value);
        return formula.compute(values);
    }
}

class Sheet {
    private final Map<String, Cell> cells = new HashMap<>();

    int value(String cell) { return cell(cell).value; }

    void watch(String cell, CellWatcher watcher) { cell(cell).watchers.add(watcher); }

    void setNumber(String cell, int number) {
        Cell start = cell(cell);
        start.follow(null, new ArrayList<>());
        settle(start, number, reachedFrom(start));
    }

    boolean setFormula(String cell, Formula formula) {
        Cell start = cell(cell);
        List<Cell> inputs = new ArrayList<>();
        for (String name : formula.inputs()) inputs.add(cell(name));
        List<Cell> reached = reachedFrom(start);
        for (Cell input : inputs) if (reached.contains(input)) return false;
        start.follow(formula, inputs);
        settle(start, start.compute(), reached);
        return true;
    }

    private Cell cell(String name) { return cells.computeIfAbsent(name, Cell::new); }

    /** The start and every cell that depends on it, inputs before users. */
    private List<Cell> reachedFrom(Cell start) {
        List<Cell> order = new ArrayList<>();
        visit(start, new HashSet<>(), order);
        Collections.reverse(order);
        return order;
    }

    private void visit(Cell cell, Set<Cell> seen, List<Cell> order) {
        if (!seen.add(cell)) return;
        for (Cell user : cell.users) visit(user, seen, order);
        order.add(cell);
    }

    private void settle(Cell start, int startValue, List<Cell> reached) {
        List<Cell> changed = new ArrayList<>();
        for (Cell cell : reached) {
            if (cell != start && Collections.disjoint(cell.inputs, changed)) continue;
            int now = cell == start ? startValue : cell.compute();
            if (now == cell.value) continue;
            cell.value = now;
            changed.add(cell);
        }
        changed.sort(Comparator.comparing(c -> c.name));
        for (Cell cell : changed) {
            for (CellWatcher watcher : cell.watchers) watcher.changed(cell.name, cell.value);
        }
    }
}

// ---- The program around your classes. ----
class Recipe implements Formula {
    private final String cell, kind;
    private final List<String> names, made;

    Recipe(String cell, String kind, List<String> names, List<String> made) {
        this.cell = cell;
        this.kind = kind;
        this.names = names;
        this.made = made;
    }

    public List<String> inputs() { return new ArrayList<>(names); }

    public int compute(List<Integer> values) {
        made.add(cell);
        if (kind.equals("max")) return Collections.max(values);
        if (kind.equals("min")) return Collections.min(values);
        int sum = 0;
        for (int v : values) sum += v;
        return sum;
    }
}

class Eye implements CellWatcher {
    private final Sheet sheet;
    private final String other;
    private final List<String> notes;

    Eye(Sheet sheet, String other, List<String> notes) {
        this.sheet = sheet;
        this.other = other;
        this.notes = notes;
    }

    public void changed(String cell, int value) {
        notes.add(cell + "=" + value + "/" + other + "=" + sheet.value(other));
    }
}

public class Main {
    static String joined(List<String> words) { return words.isEmpty() ? "-" : String.join(" ", words); }

    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Sheet sheet = new Sheet();
        List<String> made = new ArrayList<>(), notes = new ArrayList<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), cell = in.next();
            if (command.equals("value")) {
                out.append(sheet.value(cell)).append('\n');
            } else if (command.equals("watch")) {
                sheet.watch(cell, new Eye(sheet, in.next(), notes));
            } else {
                made.clear();
                notes.clear();
                if (command.equals("set")) {
                    sheet.setNumber(cell, in.nextInt());
                } else {
                    String kind = in.next();
                    List<String> names = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) names.add(in.next());
                    if (!sheet.setFormula(cell, new Recipe(cell, kind, names, made))) out.append("loop ");
                }
                Collections.sort(made);
                out.append(joined(made)).append(" | ").append(joined(notes)).append('\n');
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
