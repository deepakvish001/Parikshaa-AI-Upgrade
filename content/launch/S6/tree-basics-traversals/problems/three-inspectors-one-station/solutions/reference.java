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
    static void walk(TreeNode node, List<Integer> pre, List<Integer> mid, List<Integer> post) {
        if (node == null) return;
        pre.add(node.val);  // viz: take
        walk(node.left, pre, mid, post);
        mid.add(node.val);
        walk(node.right, pre, mid, post);
        post.add(node.val);
    }

    // Return the position of station x in the three lists, counting from 1.
    static List<Integer> placeInRounds(TreeNode root, int x) {
        List<Integer> pre = new ArrayList<>(), mid = new ArrayList<>(), post = new ArrayList<>();
        walk(root, pre, mid, post);
        return Arrays.asList(pre.indexOf(x) + 1, mid.indexOf(x) + 1, post.indexOf(x) + 1);
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        int x = in.nextInt();
        TreeNode root = build(a);
        StringBuilder sb = new StringBuilder();
        for (int v : placeInRounds(root, x)) sb.append(v).append(' ');
        System.out.println(sb.toString().trim());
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
