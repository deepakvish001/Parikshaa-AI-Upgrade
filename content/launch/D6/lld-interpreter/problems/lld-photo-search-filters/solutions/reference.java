import java.io.*;
import java.util.*;

class Photo {
    final String name;
    private final Set<String> tags;

    Photo(String name, List<String> tags) {
        this.name = name;
        this.tags = new HashSet<>(tags);
    }

    boolean has(String tag) { return tags.contains(tag); }
}

interface Filter {
    boolean matches(Photo photo);

    String show();

    int strength();
}

class Tag implements Filter {
    private final String tag;

    Tag(String tag) { this.tag = tag; }

    public boolean matches(Photo photo) { return photo.has(tag); }

    public String show() { return tag; }

    public int strength() { return 4; }
}

abstract class Joined implements Filter {
    protected String inside(Filter part) {
        return part.strength() < strength() ? "( " + part.show() + " )" : part.show();
    }
}

class And extends Joined {
    private final Filter left, right;

    And(Filter left, Filter right) {
        this.left = left;
        this.right = right;
    }

    public boolean matches(Photo photo) { return left.matches(photo) && right.matches(photo); }

    public String show() { return inside(left) + " and " + inside(right); }

    public int strength() { return 2; }
}

class Or extends Joined {
    private final Filter left, right;

    Or(Filter left, Filter right) {
        this.left = left;
        this.right = right;
    }

    public boolean matches(Photo photo) { return left.matches(photo) || right.matches(photo); }

    public String show() { return inside(left) + " or " + inside(right); }

    public int strength() { return 1; }
}

class Not extends Joined {
    private final Filter inner;

    Not(Filter inner) { this.inner = inner; }

    public boolean matches(Photo photo) { return !inner.matches(photo); }

    public String show() { return "not " + inside(inner); }

    public int strength() { return 3; }
}

class FilterReader {
    private Deque<String> words;

    Filter read(String text) {
        words = new ArrayDeque<>(Arrays.asList(text.split(" ")));
        return any();
    }

    private boolean follows(String word) {
        if (!word.equals(words.peek())) return false;
        words.poll();
        return true;
    }

    private Filter any() {
        Filter found = all();
        while (follows("or")) found = new Or(found, all());
        return found;
    }

    private Filter all() {
        Filter found = one();
        while (follows("and")) found = new And(found, one());
        return found;
    }

    private Filter one() {
        if (follows("not")) return new Not(one());
        if (!follows("(")) return new Tag(words.poll());
        Filter found = any();
        follows(")");
        return found;
    }
}

// ---- The program around your classes. ----
class Xor implements Filter {
    private final String a, b;

    Xor(String a, String b) {
        this.a = a;
        this.b = b;
    }

    public boolean matches(Photo photo) { return photo.has(a) != photo.has(b); }

    public String show() { return a + " xor " + b; }

    public int strength() { return 0; }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader input = new BufferedReader(new InputStreamReader(System.in));
        StringBuilder out = new StringBuilder();
        List<Photo> album = new ArrayList<>();
        Map<String, Filter> filters = new HashMap<>();
        FilterReader reader = new FilterReader();
        for (int q = Integer.parseInt(input.readLine().trim()); q > 0; q--) {
            String row = input.readLine().trim();
            String[] a = row.split(" ");
            switch (a[0]) {
                case "photo" -> album.add(new Photo(a[1], Arrays.asList(a).subList(2, a.length)));
                case "read" -> filters.put(a[1], reader.read(row.split(" ", 3)[2]));
                case "xor" -> filters.put(a[1], new Xor(a[2], a[3]));
                case "and" -> filters.put(a[1], new And(filters.get(a[2]), filters.get(a[3])));
                case "or" -> filters.put(a[1], new Or(filters.get(a[2]), filters.get(a[3])));
                case "not" -> filters.put(a[1], new Not(filters.get(a[2])));
                case "find" -> {
                    StringJoiner names = new StringJoiner(" ").setEmptyValue("-");
                    for (Photo p : album) if (filters.get(a[1]).matches(p)) names.add(p.name);
                    out.append(names).append('\n');
                }
                default -> out.append(filters.get(a[1]).show()).append('\n');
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
