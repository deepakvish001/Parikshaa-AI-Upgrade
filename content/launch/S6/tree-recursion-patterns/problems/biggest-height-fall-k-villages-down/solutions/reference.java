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

    static int best = 0;

    static void walk(TreeNode node, int k, int[] high, int depth) {
        if (node == null) return;
        int top = depth == 0 ? node.val : Math.max(high[depth - 1], node.val);
        high[depth] = top;  // viz: down
        if (depth >= k) best = Math.max(best, high[depth - k] - node.val);
        walk(node.left, k, high, depth + 1);
        walk(node.right, k, high, depth + 1);
    }

    // Return the largest value(upper) - value(lower) with lower at least k edges below upper, or 0.
    static int biggestFall(TreeNode root, int k) {
        best = 0;
        walk(root, k, new int[20001], 0);
        return best;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m0 = in.nextInt();
        int[] a0 = new int[m0];
        for (int i = 0; i < m0; i++) a0[i] = in.nextInt();
        TreeNode root = build(a0);
        int k = in.nextInt();
        System.out.println(biggestFall(root, k));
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
