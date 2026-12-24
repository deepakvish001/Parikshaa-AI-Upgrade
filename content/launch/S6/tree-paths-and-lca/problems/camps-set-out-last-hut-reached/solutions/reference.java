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

    // Return {node, time}: the node farthest from its nearest camp, smallest number on a tie.
    static int[] lastHut(TreeNode root, int[] camps) {
        int[] up = new int[LIMIT];
        ArrayList<Integer> order = scan(root, up);
        List<List<Integer>> near = links(up, order);
        int[] minute = new int[LIMIT];
        Arrays.fill(minute, -1);
        List<Integer> reached = new ArrayList<>();
        for (int c : camps) {
            minute[c] = 0;
            reached.add(c);
        }
        for (int h = 0; h < reached.size(); h++) {
            int v = reached.get(h);
            for (int w : near.get(v)) {
                if (minute[w] >= 0) continue;
                minute[w] = minute[v] + 1;
                reached.add(w);  // viz: check
            }
        }
        int best = reached.get(0);
        for (int v : reached)
            if (minute[v] > minute[best] || (minute[v] == minute[best] && v < best)) best = v;
        return new int[] {best, minute[best]};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        int[] a = new int[m];
        for (int i = 0; i < m; i++) a[i] = in.nextInt();
        TreeNode root = build(a);
        int[] camps = new int[in.nextInt()];
        for (int i = 0; i < camps.length; i++) camps[i] = in.nextInt();
        int[] answer = lastHut(root, camps);
        System.out.println(answer[0] + " " + answer[1]);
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
