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

    // Return the lamps in lighting order; turn around only after a row with an odd number of lamps.
    static List<Integer> lampOrder(TreeNode root) {
        List<Integer> order = new ArrayList<>();
        List<TreeNode> row = new ArrayList<>();
        row.add(root);
        boolean backwards = false;
        while (!row.isEmpty()) {
            int n = row.size();
            for (int i = 0; i < n; i++) order.add(row.get(backwards ? n - 1 - i : i).val);  // viz: light
            if (n % 2 == 1) backwards = !backwards;
            List<TreeNode> nxt = new ArrayList<>();
            for (TreeNode node : row) {
                if (node.left != null) nxt.add(node.left);
                if (node.right != null) nxt.add(node.right);
            }
            row = nxt;
        }
        return order;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        List<Integer> answer = lampOrder(root);
        StringBuilder sb = new StringBuilder();
        for (int v : answer) sb.append(v).append(' ');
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
