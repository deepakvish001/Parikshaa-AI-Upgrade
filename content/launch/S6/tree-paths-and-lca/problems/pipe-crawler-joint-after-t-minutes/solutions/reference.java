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

    // Return the node reached after t steps on the path from a to b (b if the path is shorter).
    static int jointAfter(TreeNode root, int a, int b, int t) {
        int[] up = new int[LIMIT];
        scan(root, up);
        ArrayList<Integer> left = new ArrayList<>(), right = new ArrayList<>();
        for (int v = a; v != 0; v = up[v]) {
            left.add(v);  // viz: from_a
        }
        for (int v = b; v != 0; v = up[v]) {
            right.add(v);  // viz: from_b
        }
        int turn = 0;
        while (!left.isEmpty() && !right.isEmpty() && left.get(left.size() - 1).equals(right.get(right.size() - 1))) {
            turn = left.remove(left.size() - 1);  // viz: cut
            right.remove(right.size() - 1);
        }
        left.add(turn);
        for (int i = right.size() - 1; i >= 0; i--) left.add(right.get(i));
        return left.get(Math.min(t, left.size() - 1));
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int x = in.nextInt(), y = in.nextInt(), t = in.nextInt();
        System.out.println(jointAfter(root, x, y, t));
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
