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

    // the lower end of every road on the way from x to y
    static List<Integer> roadEnds(int[] up, int x, int y) {
        ArrayList<Integer> left = new ArrayList<>(), right = new ArrayList<>();
        for (; x != 0; x = up[x]) left.add(x);
        for (; y != 0; y = up[y]) right.add(y);
        while (!left.isEmpty() && !right.isEmpty() && left.get(left.size() - 1).equals(right.get(right.size() - 1))) {
            left.remove(left.size() - 1);
            right.remove(right.size() - 1);
        }
        left.addAll(right);
        return left;
    }

    // Return the number of edges that lie on both the a-b path and the c-d path.
    static int sharedRoads(TreeNode root, int a, int b, int c, int d) {
        int[] up = new int[LIMIT];
        scan(root, up);
        List<Integer> first = roadEnds(up, a, b);
        List<Integer> second = roadEnds(up, c, d);
        boolean[] used = new boolean[LIMIT];
        for (int v : first) used[v] = true;
        int shared = 0;
        for (int v : second) {
            shared += used[v] ? 1 : 0;  // viz: compare
        }
        return shared;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int p = in.nextInt(), q = in.nextInt(), r = in.nextInt(), s = in.nextInt();
        System.out.println(sharedRoads(root, p, q, r, s));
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
