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
    static void walk(TreeNode node, int depth, int k, List<Integer> found) {
        if (node == null) return;
        if (depth == k) {
            found.add(node.val);  // viz: take
        }
        walk(node.left, depth + 1, k, found);
        walk(node.right, depth + 1, k, found);
    }

    // Return the passengers waiting at the stations exactly k stops from the junction.
    static int passengersAt(TreeNode root, int k) {
        List<Integer> found = new ArrayList<>();
        walk(root, 0, k, found);
        int total = 0;
        for (int v : found) total += v;
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        int k = in.nextInt();
        TreeNode root = build(a);
        System.out.println(passengersAt(root, k));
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
