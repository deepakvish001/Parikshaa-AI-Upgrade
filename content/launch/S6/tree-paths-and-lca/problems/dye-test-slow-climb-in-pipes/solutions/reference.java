import java.io.*;
import java.util.*;

public class Main {
    static class TreeNode {
        int val;
        TreeNode left, right;
        TreeNode(int v) { val = v; }
    }

    // a is the level order, -1 for no child
    static TreeNode build(int[] a) {
        TreeNode root = new TreeNode(a[0]);
        ArrayList<TreeNode> q = new ArrayList<>();
        q.add(root);
        int i = 1;
        for (int h = 0; h < q.size(); h++) {
            TreeNode node = q.get(h);
            if (i < a.length && a[i] != -1) q.add(node.left = new TreeNode(a[i]));
            i++;
            if (i < a.length && a[i] != -1) q.add(node.right = new TreeNode(a[i]));
            i++;
        }
        return root;
    }

    static final int LIMIT = 100001;

    // fills up[] with parent numbers (0 for the top) and returns the numbers from the top downwards
    static ArrayList<Integer> scan(TreeNode root, int[] up) {
        ArrayList<TreeNode> q = new ArrayList<>();
        ArrayList<Integer> order = new ArrayList<>();
        q.add(root);
        order.add(root.val);
        up[root.val] = 0;
        for (int h = 0; h < q.size(); h++) {
            TreeNode node = q.get(h);
            for (TreeNode child : new TreeNode[] {node.left, node.right}) {
                if (child == null) continue;
                up[child.val] = node.val;
                q.add(child);
                order.add(child.val);
            }
        }
        return order;
    }

    // the numbers directly joined to every number
    static List<List<Integer>> links(int[] up, ArrayList<Integer> order) {
        List<List<Integer>> near = new ArrayList<>();
        for (int i = 0; i < LIMIT; i++) near.add(new ArrayList<>(0));
        for (int i = 1; i < order.size(); i++) {
            int v = order.get(i);
            near.get(v).add(up[v]);
            near.get(up[v]).add(v);
        }
        return near;
    }

    // Return the time the farthest node is reached: 1 per step down, u per step up.
    static int lastDye(TreeNode root, int s, int u) {
        int[] up = new int[LIMIT];
        ArrayList<Integer> order = scan(root, up);
        List<List<Integer>> near = links(up, order);
        int[] minute = new int[LIMIT];
        Arrays.fill(minute, -1);
        minute[s] = 0;
        List<Integer> reached = new ArrayList<>(List.of(s));
        int last = 0;
        for (int h = 0; h < reached.size(); h++) {
            int v = reached.get(h);
            for (int w : near.get(v)) {
                if (minute[w] >= 0) continue;
                minute[w] = minute[v] + (w == up[v] ? u : 1);
                last = Math.max(last, minute[w]);
                reached.add(w);  // viz: wet
            }
        }
        return last;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int s = in.nextInt(), u = in.nextInt();
        System.out.println(lastDye(root, s, u));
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
