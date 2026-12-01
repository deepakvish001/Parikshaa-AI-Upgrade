import java.io.*;
import java.util.*;

public class Main {
    static int k, target;
    static int[] lineW;         // weights along the line, heaviest first
    static boolean[] used;   // used[p]: parcel at line position p is already in a truck
    static int[] truck;      // truck[p]: truck number (1..k) of line position p

    // Starts truck t (0-based) with the first free parcel; true when every parcel gets a truck.
    static boolean openTruck(int t) {
        int n = lineW.length;
        // Base case: k - 1 trucks are full, so the free parcels weigh exactly target. They are the last truck.
        if (t == k - 1) {
            for (int p = 0; p < n; p++)
                if (!used[p]) truck[p] = t + 1;
            return true;  // viz: done
        }
        // freeAfter[p] = weight of the free parcels at line positions p, p + 1, ..., n - 1 (for the bound).
        int[] freeAfter = new int[n + 1];
        for (int p = n - 1; p >= 0; p--) freeAfter[p] = freeAfter[p + 1] + (used[p] ? 0 : lineW[p]);
        // Symmetry: the trucks are all alike, so a new truck always starts with the first free parcel.
        int first = 0;
        while (used[first]) first++;
        used[first] = true;
        truck[first] = t + 1;  // viz: open
        if (loadTruck(t, first + 1, lineW[first], freeAfter)) return true;
        used[first] = false;
        truck[first] = 0;
        return false;
    }

    // Adds parcels from line position start on to truck t, which already holds load.
    static boolean loadTruck(int t, int start, int load, int[] freeAfter) {
        // The truck is exactly full: open the next one.
        if (load == target) return openTruck(t + 1);
        int n = lineW.length;
        int tried = -1;
        for (int p = start; p < n; p++) {
            // Bound: all free parcels from here on cannot fill the truck, and later p only have less.
            if (load + freeAfter[p] < target) break;
            int x = lineW[p];
            // Capacity, and equal weights: a parcel as heavy as the one that just failed fails too.
            if (used[p] || load + x > target || x == tried) continue;
            used[p] = true;  // choose
            truck[p] = t + 1;  // viz: take
            if (loadTruck(t, p + 1, load + x, freeAfter)) return true;  // explore
            used[p] = false;
            truck[p] = 0;  // viz: undo
            tried = x;
            // Fail fast: x filled the truck exactly and still failed, so no other choice here can work.
            if (load + x == target) break;
        }
        return false;
    }

    // Returns the truck (1..k) of every parcel in input order, or null when no packing exists.
    static int[] packTrucks(int[] w, int kk) {
        int n = w.length;
        k = kk;
        long total = 0;
        int heaviest = 0;
        for (int x : w) {
            total += x;
            heaviest = Math.max(heaviest, x);
        }
        // Prune 1: k equal loads need a total that k divides.
        if (total % k != 0) return null;
        target = (int) (total / k);
        // Prune 2: a parcel heavier than one truckload never fits.
        if (heaviest > target) return null;
        // The line: heaviest first, equal weights in input order.
        Integer[] order = new Integer[n];
        for (int i = 0; i < n; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(w[b], w[a]));  // stable for objects
        lineW = new int[n];
        for (int p = 0; p < n; p++) lineW[p] = w[order[p]];
        used = new boolean[n];
        truck = new int[n];
        if (!openTruck(0)) return null;
        int[] answer = new int[n];
        for (int p = 0; p < n; p++) answer[order[p]] = truck[p];
        return answer;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), kk = in.nextInt();
        int[] w = new int[n];
        for (int i = 0; i < n; i++) w[i] = in.nextInt();
        int[] answer = packTrucks(w, kk);
        StringBuilder out = new StringBuilder();
        if (answer == null) {
            out.append("NO\n");
        } else {
            out.append("YES\n");
            for (int i = 0; i < n; i++) out.append(answer[i]).append(i + 1 < n ? ' ' : '\n');
        }
        System.out.print(out);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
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
