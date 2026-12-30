import java.io.*;
import java.math.BigInteger;
import java.util.*;

class CardCodes {
    static final String ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

    CardCodes(int width) {
        // TODO: keep what both ways need
    }

    String encode(long n) {
        return "";
    }

    BigInteger decode(String text) {
        return null;
    }
}

// ---- The program around your class. ----
public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        CardCodes codes = new CardCodes(Integer.parseInt(in.readLine().trim()));
        StringBuilder out = new StringBuilder();
        for (int i = 1; i < q; i++) {
            String[] w = in.readLine().split(" ");
            if (w[0].equals("code")) {
                out.append(codes.encode(Long.parseLong(w[1]))).append('\n');
            } else {
                BigInteger n = codes.decode(w.length > 1 ? w[1] : "");
                out.append(n == null ? "bad" : n).append('\n');
            }
        }
        System.out.print(out);
    }
}
