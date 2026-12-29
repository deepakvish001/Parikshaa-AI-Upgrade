import java.io.*;
import java.util.*;

interface MessageVisitor {
    void visitText(TextMessage message);
    void visitVoice(VoiceMessage message);
    void visitForward(ForwardMessage message);
}

interface Message {
    void accept(MessageVisitor visitor);
}

class TextMessage implements Message {
    private final String sender;
    private final List<String> words;

    TextMessage(String sender, List<String> words) {
        this.sender = sender;
        this.words = words;
    }

    String sender() { return sender; }
    List<String> words() { return words; }
    public void accept(MessageVisitor visitor) { visitor.visitText(this); }
}

class VoiceMessage implements Message {
    private final String sender;
    private final int seconds;

    VoiceMessage(String sender, int seconds) {
        this.sender = sender;
        this.seconds = seconds;
    }

    String sender() { return sender; }
    int seconds() { return seconds; }
    public void accept(MessageVisitor visitor) { visitor.visitVoice(this); }
}

class ForwardMessage implements Message {
    private final String sender;
    private final Message inner;

    ForwardMessage(String sender, Message inner) {
        this.sender = sender;
        this.inner = inner;
    }

    String sender() { return sender; }
    Message inner() { return inner; }
    public void accept(MessageVisitor visitor) { visitor.visitForward(this); }
}

class Inbox {
    private final List<Message> messages = new ArrayList<>();

    void add(Message message) { messages.add(message); }

    void visit(MessageVisitor visitor) {
        for (Message message : messages) message.accept(visitor);
    }
}

class CountVisitor implements MessageVisitor {
    private int texts = 0, voices = 0, forwards = 0;

    public void visitText(TextMessage message) { texts++; }
    public void visitVoice(VoiceMessage message) { voices++; }
    public void visitForward(ForwardMessage message) { forwards++; }
    int texts() { return texts; }
    int voices() { return voices; }
    int forwards() { return forwards; }
}

class SearchVisitor implements MessageVisitor {
    private final String word;
    private final List<Integer> found = new ArrayList<>();
    private int place = 0;

    SearchVisitor(String word) { this.word = word; }

    private void next(boolean holds) {
        place++;
        if (holds) found.add(place);
    }

    public void visitText(TextMessage message) { next(message.words().contains(word)); }
    public void visitVoice(VoiceMessage message) { next(false); }
    public void visitForward(ForwardMessage message) {
        SearchVisitor inside = new SearchVisitor(word);
        message.inner().accept(inside);
        next(!inside.found().isEmpty());
    }
    List<Integer> found() { return new ArrayList<>(found); }
}

class ExportVisitor implements MessageVisitor {
    private final List<String> lines = new ArrayList<>();

    public void visitText(TextMessage message) {
        lines.add(message.sender() + ":" + String.join("+", message.words()));
    }
    public void visitVoice(VoiceMessage message) {
        lines.add(message.sender() + ":[" + message.seconds() + "s]");
    }
    public void visitForward(ForwardMessage message) {
        ExportVisitor inside = new ExportVisitor();
        message.inner().accept(inside);
        lines.add(message.sender() + ">" + inside.lines().get(0));
    }
    List<String> lines() { return new ArrayList<>(lines); }
}

// ---- The program around your classes. ----
class PeopleVisitor implements MessageVisitor {
    final TreeSet<String> people = new TreeSet<>();

    public void visitText(TextMessage message) { people.add(message.sender()); }
    public void visitVoice(VoiceMessage message) { people.add(message.sender()); }
    public void visitForward(ForwardMessage message) {
        people.add(message.sender());
        message.inner().accept(this);
    }
}

public class Main {
    private static final StringBuilder out = new StringBuilder();

    private static void show(Collection<?> items) {
        StringJoiner line = new StringJoiner(" ");
        for (Object item : items) line.add(item.toString());
        out.append(items.isEmpty() ? "-" : line.toString()).append('\n');
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        Map<String, Inbox> boxes = new LinkedHashMap<>();
        Map<String, List<Message>> sent = new HashMap<>();
        String at = "main";
        boxes.put(at, new Inbox());
        sent.put(at, new ArrayList<>());
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next();
            Inbox box = boxes.get(at);
            Message message = null;
            switch (name) {
                case "inbox" -> {
                    at = in.next();
                    boxes.putIfAbsent(at, new Inbox());
                    sent.putIfAbsent(at, new ArrayList<>());
                }
                case "text" -> {
                    String sender = in.next();
                    List<String> words = new ArrayList<>();
                    for (int k = in.nextInt(); k > 0; k--) words.add(in.next());
                    message = new TextMessage(sender, words);
                }
                case "voice" -> message = new VoiceMessage(in.next(), in.nextInt());
                case "forward" -> message = new ForwardMessage(in.next(), sent.get(at).get(in.nextInt() - 1));
                case "count" -> {
                    CountVisitor v = new CountVisitor();
                    box.visit(v);
                    show(List.of(v.texts(), v.voices(), v.forwards()));
                }
                case "export" -> {
                    ExportVisitor v = new ExportVisitor();
                    box.visit(v);
                    v.lines().add("scribble"); // the caller's own list
                    show(v.lines());
                }
                case "people" -> {
                    PeopleVisitor v = new PeopleVisitor();
                    box.visit(v);
                    show(v.people);
                }
                default -> {
                    SearchVisitor v = new SearchVisitor(in.next());
                    if (name.equals("search")) box.visit(v);
                    else for (Inbox one : boxes.values()) one.visit(v);
                    v.found().add(0);
                    show(v.found());
                }
            }
            if (message != null) {
                sent.get(at).add(message);
                box.add(message);
            }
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
