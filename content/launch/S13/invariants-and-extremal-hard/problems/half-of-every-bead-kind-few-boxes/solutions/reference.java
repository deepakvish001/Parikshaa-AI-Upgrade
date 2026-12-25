import java.io.*;
import java.util.*;

public class Main {
    // a direction v with sum v[j] * boxes[held[j]] = 0 and largest |v[j]| = 1, for the d + 1 held boxes
    static double[] kernel(int[][] boxes, int[] held, int d) {
        int m = d + 1, step = 0;
        double[][] rows = new double[d][m];
        for (int i = 0; i < d; i++) {
            for (int j = 0; j < m; j++) rows[i][j] = boxes[held[j]][i];
        }
        int[] place = new int[m];
        for (int j = 0; j < m; j++) place[j] = j;
        for (; step < d; step++) {
            double top = 0;
            int r = -1, c = -1;
            for (int i = step; i < d; i++) {
                for (int j = step; j < m; j++) {
                    if (Math.abs(rows[i][place[j]]) > top) {
                        top = Math.abs(rows[i][place[j]]);
                        r = i;
                        c = j;
                    }
                }
            }
            if (top < 1e-7) break;
            double[] row = rows[step];
            rows[step] = rows[r];
            rows[r] = row;
            int p = place[step];
            place[step] = place[c];
            place[c] = p;
            for (int i = step + 1; i < d; i++) {
                double f = rows[i][place[step]] / rows[step][place[step]];
                for (int j = step; j < m; j++) rows[i][place[j]] -= f * rows[step][place[j]];
            }
        }
        double[] v = new double[m];
        v[place[step]] = 1;
        double most = 1;
        for (int i = step - 1; i >= 0; i--) {
            double sum = 0;
            for (int j = i + 1; j <= step; j++) sum += rows[i][place[j]] * v[place[j]];
            v[place[i]] = -sum / rows[i][place[i]];
            most = Math.max(most, Math.abs(v[place[i]]));
        }
        for (int j = 0; j < m; j++) v[j] /= most;
        return v;
    }

    // boxes[i][j]: beads of kind j + 1 in box i + 1. Return the numbers of the chosen boxes, from 1.
    static List<Integer> pickBoxes(int[][] boxes, int d) {
        List<Integer> full = new ArrayList<>(), none = new ArrayList<>();
        int[] held = new int[d + 1];
        double[] x = new double[d + 1];
        int size = 0;
        for (int i = 0; i < boxes.length; i++) {
            held[size] = i;
            x[size++] = 0.5;  // viz: box
            if (size <= d) continue;
            double[] v = kernel(boxes, held, d);
            double step = 1e18;
            for (int j = 0; j < size; j++) {
                if (v[j] > 0) step = Math.min(step, (1 - x[j]) / v[j]);
                if (v[j] < 0) step = Math.min(step, x[j] / -v[j]);
            }
            int keep = 0;
            for (int j = 0; j < size; j++) {
                double part = x[j] + step * v[j];
                if (part < 1e-12) {
                    none.add(held[j] + 1);
                } else if (part > 1 - 1e-12) {
                    full.add(held[j] + 1);
                } else {
                    held[keep] = held[j];
                    x[keep++] = part;
                }
            }
            size = keep;
        }
        List<Integer> chosen = full.size() <= none.size() ? full : none;
        for (int j = 0; j < size; j++) chosen.add(held[j] + 1);
        Collections.sort(chosen);
        return chosen;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), d = in.nextInt();
        int[][] boxes = new int[n][d];
        for (int[] box : boxes) {
            for (int j = 0; j < d; j++) box[j] = in.nextInt();
        }
        List<Integer> chosen = pickBoxes(boxes, d);
        StringBuilder out = new StringBuilder();
        out.append(chosen.size()).append('\n');
        for (int i : chosen) out.append(i).append(' ');
        System.out.println(out);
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
