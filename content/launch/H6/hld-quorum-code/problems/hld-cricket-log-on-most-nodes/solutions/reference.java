import java.io.*;
import java.util.*;

record Entry(int term, String ball) {}

/** What append returns. */
record Answer(int term, boolean ok, int match) {}

class Follower {
    int term, commit = 0;
    final List<Entry> log;

    Follower(int term, List<Entry> log) {
        this.term = term;
        this.log = log;
    }

    Answer append(int t, int prev, int prevTerm, List<Entry> entries, int commit) {
        if (t < term) return new Answer(term, false, 0);
        term = t;
        if (prev > 0 && (log.size() < prev || log.get(prev - 1).term() != prevTerm)) return new Answer(term, false, 0);
        int i = prev;
        for (Entry entry : entries) {
            if (i < log.size() && log.get(i).term() != entry.term()) log.subList(i, log.size()).clear();
            if (i == log.size()) log.add(entry);
            i++;
        }
        int match = prev + entries.size();
        this.commit = Math.max(this.commit, Math.min(commit, match));
        return new Answer(term, true, match);
    }
}

class Leader {
    final int term, n;
    final List<Entry> log;
    int commit = 0;
    boolean over = false;
    final int[] next, match; // by the follower's number; place 0 is not used

    Leader(int term, List<Entry> log, int n) {
        this.term = term;
        this.log = log;
        this.n = n;
        next = new int[n];
        match = new int[n];
        Arrays.fill(next, log.size() + 1);
    }

    void reply(int f, int t, boolean ok, int match) {
        if (t > term) {
            over = true;
            return;
        }
        if (!ok) {
            next[f] = Math.max(next[f] - 1, this.match[f] + 1);
            return;
        }
        this.match[f] = Math.max(this.match[f], match);
        next[f] = this.match[f] + 1;
        for (int place = log.size(); place > commit && log.get(place - 1).term() == term; place--) {
            int have = 1;
            for (int other = 1; other < n; other++) {
                if (this.match[other] >= place) have++;
            }
            if (2 * have > n) {
                commit = place;
                return;
            }
        }
    }
}

// ---- The program around your classes. ----
/** A message to a follower, or a follower's answer to the leader (to is 0). */
record Waiting(int source, int to, int t, int prev, int prevTerm, List<Entry> entries, int commit, Answer answer) {}

public class Main {
    static final StringBuilder out = new StringBuilder();

    static void print(String line) {
        out.append(line).append("\n");
    }

    static void printLog(int i, int commit, List<Entry> log) {
        StringBuilder line = new StringBuilder("log " + i + " commit " + commit);
        for (Entry e : log) line.append(" ").append(e.term()).append(":").append(e.ball());
        print(line.toString());
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int q = Integer.parseInt(in.readLine().trim());
        String[] s = in.readLine().split(" ");
        int n = Integer.parseInt(s[0]), most = Integer.parseInt(s[1]);
        Leader leader = null;
        Follower[] followers = new Follower[n];
        for (int i = 0; i < n; i++) {
            String[] w = in.readLine().trim().split(" ");
            List<Entry> log = new ArrayList<>();
            for (int k = 1; k < w.length; k++) {
                String[] e = w[k].split(":");
                log.add(new Entry(Integer.parseInt(e[0]), e[1]));
            }
            if (i == 0) leader = new Leader(Integer.parseInt(w[0]), log, n);
            else followers[i] = new Follower(Integer.parseInt(w[0]), log);
        }
        List<Waiting> waiting = new ArrayList<>();
        for (int c = 0; c < q - 1 - n; c++) {
            String[] w = in.readLine().split(" ");
            String kind = w[0];
            if (kind.equals("ball") || kind.equals("send")) {
                if (leader.over) {
                    print("no leader");
                } else if (kind.equals("ball")) {
                    leader.log.add(new Entry(leader.term, w[1]));
                    print("ball at " + leader.log.size());
                } else {
                    int f = Integer.parseInt(w[1]);
                    int prev = leader.next[f] - 1;
                    int prevTerm = prev > 0 ? leader.log.get(prev - 1).term() : 0;
                    List<Entry> entries = new ArrayList<>(leader.log.subList(prev, Math.min(prev + most, leader.log.size())));
                    waiting.add(new Waiting(0, f, leader.term, prev, prevTerm, entries, leader.commit, null));
                    print("to " + f + ": prev " + prev + " term " + prevTerm + ", entries " + entries.size() + ", commit " + leader.commit);
                }
                continue;
            }
            if (waiting.isEmpty()) {
                print("no message");
                continue;
            }
            int place = Integer.parseInt(w[1]) % waiting.size();
            Waiting m = kind.equals("copy") ? waiting.get(place) : waiting.remove(place);
            if (kind.equals("lose")) {
                print("lost from " + m.source() + " to " + m.to());
            } else if (m.to() > 0) {
                Follower f = followers[m.to()];
                Answer a = f.append(m.t(), m.prev(), m.prevTerm(), new ArrayList<>(m.entries()), m.commit());
                waiting.add(new Waiting(m.to(), 0, 0, 0, 0, null, 0, a));
                print(m.to() + ": " + (a.ok() ? "yes " : "no ") + a.match() + " term " + a.term() + ", length " + f.log.size() + ", commit " + f.commit);
            } else if (leader.over) {
                print("no leader");
            } else {
                leader.reply(m.source(), m.answer().term(), m.answer().ok(), m.answer().match());
                print(leader.over ? "leader over" : "from " + m.source() + ": leader commit " + leader.commit);
            }
        }
        printLog(0, leader.commit, leader.log);
        for (int i = 1; i < n; i++) printLog(i, followers[i].commit, followers[i].log);
        System.out.print(out);
    }
}
