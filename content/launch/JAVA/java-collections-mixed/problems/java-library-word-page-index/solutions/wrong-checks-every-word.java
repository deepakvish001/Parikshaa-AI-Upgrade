import java.io.*;
import java.util.*;

public class Main {
    static class Index {
        private final Map<Integer, Set<String>> books = new HashMap<>();
        private final TreeMap<String, TreeSet<Integer>> index = new TreeMap<>();

        boolean add(int id, List<String> words) {
            if (books.containsKey(id)) return false;
            Set<String> own = new HashSet<>(words);
            books.put(id, own);
            for (String w : own) index.computeIfAbsent(w, x -> new TreeSet<>()).add(id);
            return true;
        }

        boolean remove(int id) {
            Set<String> own = books.remove(id);
            if (own == null) return false;
            for (String w : own) {
                TreeSet<Integer> ids = index.get(w);
                ids.remove(id);
                if (ids.isEmpty()) index.remove(w);
            }
            return true;
        }

        String find(String word) {
            TreeSet<Integer> ids = index.get(word);
            if (ids == null) return "0";
            StringBuilder sb = new StringBuilder().append(ids.size());
            int shown = 0;
            for (int id : ids) {
                if (shown++ == 3) break;
                sb.append(' ').append(id);
            }
            return sb.toString();
        }

        String prefix(String start) {
            StringJoiner found = new StringJoiner(" ");
            found.setEmptyValue("-");
            int shown = 0;
            for (Map.Entry<String, TreeSet<Integer>> e : index.entrySet()) {
                if (!e.getKey().startsWith(start)) continue;
                if (shown++ == 3) break;
                found.add(e.getKey() + ":" + e.getValue().size());
            }
            return found.toString();
        }

        String both(String a, String b) {
            TreeSet<Integer> x = index.get(a), y = index.get(b);
            if (x == null || y == null) return "0";
            TreeSet<Integer> common = new TreeSet<>(x);
            common.retainAll(y);
            return common.isEmpty() ? "0" : common.size() + " " + common.first();
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        Index index = new Index();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            if (op.equals("add")) {
                int id = in.nextInt(), k = in.nextInt();
                List<String> words = new ArrayList<>();
                for (int i = 0; i < k; i++) words.add(in.next());
                out.append(index.add(id, words) ? "yes" : "no");
            } else if (op.equals("remove")) out.append(index.remove(in.nextInt()) ? "yes" : "no");
            else if (op.equals("find")) out.append(index.find(in.next()));
            else if (op.equals("prefix")) out.append(index.prefix(in.next()));
            else {
                String a = in.next();
                out.append(index.both(a, in.next()));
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
