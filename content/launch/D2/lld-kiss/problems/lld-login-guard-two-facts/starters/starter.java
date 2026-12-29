import java.io.*;
import java.util.*;

class LoginGuard {
    private boolean firstWrong, secondWrong, thirdWrong;
    private boolean isLocked, timeKnown, justOpened;
    private int lockTime;

    LoginGuard(int limit, int wait) {}

    String tryLogin(boolean right, int now) {
        if (isLocked && timeKnown) {
            if (now - lockTime < 30) return "locked";
            isLocked = false;
            timeKnown = false;
            justOpened = true;
        }
        if (justOpened) {
            firstWrong = secondWrong = thirdWrong = false;
            justOpened = false;
        }
        if (right) {
            firstWrong = secondWrong = false;
            return "in";
        }
        if (!firstWrong) firstWrong = true;
        else if (!secondWrong) secondWrong = true;
        else thirdWrong = true;
        if (thirdWrong) {
            isLocked = true;
            timeKnown = true;
            lockTime = now;
        }
        return "wrong";
    }

    int secondsLeft(int now) {
        return 0; // TODO
    }
}

// ---- The program around your classes. ----
public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, LoginGuard> guards = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String command = in.next(), name = in.next();
            int a = in.nextInt();
            if (command.equals("guard")) guards.put(name, new LoginGuard(a, in.nextInt()));
            else if (command.equals("left")) out.append(guards.get(name).secondsLeft(a)).append('\n');
            else out.append(guards.get(name).tryLogin(command.equals("right"), a)).append('\n');
        }
        System.out.print(out);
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
