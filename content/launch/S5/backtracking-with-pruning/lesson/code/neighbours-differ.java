import java.util.*;

public class Main {
    static final String COLORS = "RGB";
    static int n = 3;
    static StringBuilder cur = new StringBuilder();
    static int callsEarly = 0, callsLate = 0, goodLate = 0;
    static ArrayList<String> found = new ArrayList<>();

    // Check the rule at every step: a new letter must differ from the one before it.
    static void early() {
        callsEarly++;
        if (cur.length() == n) {
            found.add(cur.toString());
            return;
        }
        for (char c : COLORS.toCharArray()) {
            int len = cur.length();
            if (len > 0 && cur.charAt(len - 1) == c) continue;  // breaks the rule: never go there
            cur.append(c);      // choose
            early();            // explore
            cur.setLength(len); // unchoose
        }
    }

    // Build every string first, check the rule only at the end.
    static void late() {
        callsLate++;
        if (cur.length() == n) {
            boolean ok = true;
            for (int i = 1; i < n; i++)
                if (cur.charAt(i) == cur.charAt(i - 1)) ok = false;
            if (ok) goodLate++;
            return;
        }
        for (char c : COLORS.toCharArray()) {
            int len = cur.length();
            cur.append(c);
            late();
            cur.setLength(len);
        }
    }

    public static void main(String[] args) {
        early();
        System.out.println(String.join(" ", found));
        System.out.println("rule at every step: " + found.size() + " strings, " + callsEarly + " calls");
        late();
        System.out.println("rule only at the end: " + goodLate + " strings, " + callsLate + " calls");
    }
}
