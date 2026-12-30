import java.io.*;
import java.util.*;

/** The other office. The program counts the calls. */
interface Office {
    /** The other office's hash of this part. */
    long ask(int part);
}

class Copy {
    static long leaf(long card, long kilos) {
        return (7919 * card + 104729 * kilos + 13) % 1000000007;
    }

    static long join(long left, long right) {
        return (31337 * left + 65537 * right + 101) % 1000000007;
    }

    private final int size;
    private final long[] tree;

    Copy(int size) {
        this.size = size;
        tree = new long[2 * size];
        for (int card = 0; card < size; card++) tree[size + card] = leaf(card, 0);
        for (int part = size - 1; part > 0; part--) mend(part);
    }

    private void mend(int part) {
        tree[part] = join(tree[2 * part], tree[2 * part + 1]);
    }

    void put(int card, int kilos) {
        int part = size + card;
        tree[part] = leaf(card, kilos);
        while (part > 1) {
            part /= 2;
            mend(part);
        }
    }

    long hash(int part) {
        return tree[part];
    }

    List<Integer> differing(Office other) {
        List<Integer> cards = new ArrayList<>();
        if (other.ask(1) != tree[1]) descend(1, other, cards);
        return cards;
    }

    /** Add the differing cards of a part that is known to differ. */
    private void descend(int part, Office other, List<Integer> cards) {
        if (part >= size) {
            cards.add(part - size);
            return;
        }
        int left = 2 * part, right = left + 1;
        boolean leftDiffers = other.ask(left) != tree[left];
        if (leftDiffers) descend(left, other, cards);
        // When the left half agrees, it can only be the right one.
        if (!leftDiffers || other.ask(right) != tree[right]) descend(right, other, cards);
    }
}

// ---- The program around your class. ----
public class Main {
    static int asked = 0;

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        int size = Integer.parseInt(in.readLine().trim());
        Copy block = new Copy(size), district = new Copy(size);
        int[] kilos = new int[size]; // what the block office holds
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("roots")) {
                out.append(block.hash(1) + " " + district.hash(1) + "\n");
            } else if (w[0].equals("compare")) {
                asked = 0;
                StringJoiner cards = new StringJoiner(" ").setEmptyValue("-");
                for (int card : block.differing(part -> {
                    asked++;
                    return district.hash(part);
                })) cards.add(String.valueOf(card));
                out.append("cards " + cards + "\nasked " + asked + "\n");
            } else {
                int card = Integer.parseInt(w[1]);
                if (w[0].equals("fix")) {
                    district.put(card, kilos[card]);
                    continue;
                }
                int now = Integer.parseInt(w[2]);
                if (!w[0].equals("district")) {
                    kilos[card] = now;
                    block.put(card, now);
                }
                if (!w[0].equals("block")) district.put(card, now);
            }
        }
        System.out.print(out);
    }
}
