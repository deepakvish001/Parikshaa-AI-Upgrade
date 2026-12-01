import java.io.*;

public class Main {
    // One clue card: the number written on it and the card to go to next (0 = the hunt ends).
    // The link is an index into the array, not a reference to another Node.
    record Node(int value, int next) {}

    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = readInt(in);
        int h = readInt(in);
        Node[] nodes = new Node[n + 1];   // slot 0 stays empty, so card i lives at nodes[i]
        for (int i = 1; i <= n; i++) {
            int value = readInt(in);
            int next = readInt(in);
            nodes[i] = new Node(value, next);
        }
        StringBuilder out = new StringBuilder();
        int cur = h;   // viz: start
        while (cur != 0) {
            Node node = nodes[cur];
            if (out.length() > 0) out.append(' ');
            out.append(node.value());   // viz: visit
            cur = node.next();   // viz: step
        }
        out.append('\n');
        System.out.print(out);
    }

    static int readInt(DataInputStream in) throws IOException {
        int c = in.read();
        while (c < '0' || c > '9') c = in.read();
        int value = 0;
        while (c >= '0' && c <= '9') {
            value = value * 10 + (c - '0');
            c = in.read();
        }
        return value;
    }
}
