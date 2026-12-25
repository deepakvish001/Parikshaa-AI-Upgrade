import java.io.*;
import java.util.*;

class Registry {
    private static final class Key {
        private final String name;
        private final Class<?> type;

        Key(String name, Class<?> type) {
            this.name = name;
            this.type = type;
        }

        @Override
        public boolean equals(Object o) {
            return o instanceof Key && ((Key) o).name.equals(name) && ((Key) o).type == type;
        }

        @Override
        public int hashCode() {
            return Objects.hash(name, type);
        }
    }

    private final Map<Key, Object> records = new HashMap<>();
    private final Set<String> names = new HashSet<>();

    <T> boolean put(String name, Class<T> type, T value) {
        T checked = type.cast(value);
        boolean seen = !names.add(name);
        records.put(new Key(name, type), checked);
        return seen;
    }

    <T> T get(String name, Class<T> type) {
        return type.cast(records.get(new Key(name, type)));
    }

    boolean remove(String name, Class<?> type) {
        return records.remove(new Key(name, type)) != null;
    }

    int countOf(Class<?> type) {
        int found = 0;
        for (Object value : records.values()) {
            if (type.isInstance(value)) found++;
        }
        return found;
    }
}

public class Main {
    static Class<?> typeOf(String t) {
        switch (t) {
            case "int": return Integer.class;
            case "num": return Number.class;
            case "str": return String.class;
            case "list": return List.class;
            default: return Object.class;
        }
    }

    @SuppressWarnings({"unchecked", "rawtypes"})
    static String sneak(Registry r, String name, String t) {
        Class raw = typeOf(t);
        Object wrong = t.equals("int") || t.equals("num") ? "oops" : Integer.valueOf(7);
        try {
            r.put(name, raw, wrong);
            return "stored";
        } catch (ClassCastException e) {
            return "refused";
        }
    }

    static <T> String text(Registry r, String name, Class<T> type) {
        T value = r.get(name, type);
        return value == null ? "-" : value.toString();
    }

    public static void main(String[] args) throws Exception {
        In in = new In();
        int q = in.nextInt();
        Registry r = new Registry();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("count")) {
                out.append(r.countOf(typeOf(in.next())));
            } else if (op.equals("sneak")) {
                String t = in.next();
                out.append(sneak(r, in.next(), t));
            } else if (op.equals("get")) {
                Class<?> type = typeOf(in.next());
                out.append(text(r, in.next(), type));
            } else if (op.equals("del")) {
                Class<?> type = typeOf(in.next());
                out.append(r.remove(in.next(), type) ? "yes" : "no");
            } else {
                String name = in.next(), v = in.next();
                boolean old;
                if (op.equals("int")) old = r.put(name, Integer.class, Integer.valueOf(v));
                else if (op.equals("num")) old = r.put(name, Number.class, Integer.valueOf(v));
                else if (op.equals("str")) old = r.put(name, String.class, v);
                else if (op.equals("words")) old = r.put(name, List.class, Collections.singletonList(v));
                else old = r.put(name, List.class, Collections.singletonList(Integer.valueOf(v)));
                out.append(old ? "replaced" : "new");
            }
            out.append('\n');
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
