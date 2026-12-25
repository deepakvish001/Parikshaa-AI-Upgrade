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

    // Return the noticed joint of each spot, leftmost spot first.
    static List<Integer> dripMap(TreeNode root) {
        TreeMap<Integer, int[]> low = new TreeMap<>();
        ArrayList<TreeNode> nodes = new ArrayList<>();
        ArrayList<int[]> at = new ArrayList<>();
        nodes.add(root);
        at.add(new int[] {0, 0});
        for (int i = 0; i < nodes.size(); i++) {
            TreeNode node = nodes.get(i);
            int x = at.get(i)[0], depth = at.get(i)[1];
            int[] old = low.get(x);
            if (old == null || depth > old[0] || (depth == old[0] && node.val < old[1])) low.put(x, new int[] {depth, node.val});  // viz: drip
            if (node.left != null) {
                nodes.add(node.left);
                at.add(new int[] {x - 1, depth + 1});
            }
            if (node.right != null) {
                nodes.add(node.right);
                at.add(new int[] {x + 2, depth + 1});
            }
        }
        List<Integer> out = new ArrayList<>();
        for (int[] best : low.values()) out.add(best[1]);
        return out;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        List<Integer> answer = dripMap(root);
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
