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

    Copy(int size) {
        // TODO: the hashes of all parts, when every card has 0 kilos
    }

    void put(int card, int kilos) {
    }

    long hash(int part) {
        return 0;
    }

    List<Integer> differing(Office other) {
        return new ArrayList<>();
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
