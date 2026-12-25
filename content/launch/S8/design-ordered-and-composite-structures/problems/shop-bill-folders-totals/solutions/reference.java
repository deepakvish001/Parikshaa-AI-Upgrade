import java.io.*;
import java.util.*;

public class Main {
    static class Node {
        final boolean folder;
        long sum = 0;
        final HashMap<String, Node> kids = new HashMap<>();

        Node(boolean folder) {
            this.folder = folder;
        }
    }

    static class BillFolders {
        private final Node root = new Node(true);

        private static String[] split(String path) {
            return path.length() == 1 ? new String[0] : path.substring(1).split("/");
        }

        private ArrayList<Node> chain(String[] names, int count) {
            ArrayList<Node> nodes = new ArrayList<>();
            nodes.add(root);
            for (int i = 0; i < count; i++) {
                Node child = nodes.get(i).kids.get(names[i]);
                if (child == null) return null;
                nodes.add(child);
            }
            return nodes;
        }

        int save(String path, int amount) {
            String[] names = split(path);
            Node node = root;
            for (int i = 0; i < names.length; i++) {
                node = node.kids.get(names[i]);
                if (node == null) break;
                if (node.folder == (i == names.length - 1)) return 0;
            }
            node = root;
            ArrayList<Node> nodes = new ArrayList<>();
            nodes.add(root);
            for (int i = 0; i < names.length; i++) {
                Node child = node.kids.get(names[i]);
                if (child == null) {
                    child = new Node(i < names.length - 1);
                    node.kids.put(names[i], child);
                }
                node = child;
                nodes.add(node);
            }
            long change = amount - node.sum;
            for (Node each : nodes) each.sum += change;
            return 1;  // viz: save
        }

        long total(String path) {
            String[] names = split(path);
            ArrayList<Node> nodes = chain(names, names.length);
            long found = nodes == null ? 0 : nodes.get(nodes.size() - 1).sum;
            return found;  // viz: ask
        }

        int move(String src, String dst) {
            String[] a = split(src), b = split(dst);
            ArrayList<Node> from = chain(a, a.length), to = chain(b, b.length - 1);
            boolean inside = b.length >= a.length && Arrays.equals(a, Arrays.copyOf(b, a.length));
            if (from == null || to == null || !to.get(to.size() - 1).folder
                    || to.get(to.size() - 1).kids.containsKey(b[b.length - 1]) || inside) return 0;
            Node node = from.remove(from.size() - 1);
            from.get(from.size() - 1).kids.remove(a[a.length - 1]);
            for (Node each : from) each.sum -= node.sum;
            to.get(to.size() - 1).kids.put(b[b.length - 1], node);
            for (Node each : to) each.sum += node.sum;
            return 1;  // viz: move
        }
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int q = in.nextInt();
        BillFolders folders = new BillFolders();
        StringBuilder out = new StringBuilder();
        while (q-- > 0) {
            String op = in.next();
            String path = in.next();
            if (op.equals("S")) out.append(folders.save(path, in.nextInt()));
            else if (op.equals("T")) out.append(folders.total(path));
            else out.append(folders.move(path, in.next()));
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
