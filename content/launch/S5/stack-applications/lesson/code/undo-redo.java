import java.util.*;

public class Main {
    // A tiny editor. Every change is saved as an action on the undo stack.
    // Undo moves the newest action to the redo stack; redo moves it back.
    // A new change clears the redo stack: that future no longer exists.
    static class Action {
        boolean isType;  // true: text was typed; false: text was deleted
        String text;     // what was typed, or what was deleted
        Action(boolean isType, String text) { this.isType = isType; this.text = text; }
    }

    static StringBuilder doc = new StringBuilder();
    static Deque<Action> undoSt = new ArrayDeque<>(), redoSt = new ArrayDeque<>();

    static void apply(Action a) {
        if (a.isType) doc.append(a.text);
        else doc.setLength(doc.length() - a.text.length());
    }
    static void unapply(Action a) {
        if (a.isType) doc.setLength(doc.length() - a.text.length());
        else doc.append(a.text);
    }
    static void type(String t) {
        Action a = new Action(true, t);
        apply(a);
        undoSt.push(a);
        redoSt.clear();
    }
    static void del(int k) {
        k = Math.min(k, doc.length());
        Action a = new Action(false, doc.substring(doc.length() - k));  // save what we remove, so undo can put it back
        apply(a);
        undoSt.push(a);
        redoSt.clear();
    }
    static boolean undo() {
        if (undoSt.isEmpty()) return false;
        Action a = undoSt.pop();
        unapply(a);
        redoSt.push(a);
        return true;
    }
    static boolean redo() {
        if (redoSt.isEmpty()) return false;
        Action a = redoSt.pop();
        apply(a);
        undoSt.push(a);
        return true;
    }

    static void show(String what, boolean ok) {
        System.out.println(String.format("%-12s", what) + (ok ? "" : "(nothing) ") + "doc=\"" + doc
                + "\" undo=" + undoSt.size() + " redo=" + redoSt.size());
    }

    public static void main(String[] args) {
        type("cat"); show("type cat", true);
        type("fish"); show("type fish", true);
        del(2); show("delete 2", true);
        show("undo", undo());
        show("undo", undo());
        show("redo", redo());
        type("dog"); show("type dog", true);
        show("redo", redo());
        show("undo", undo());
        show("undo", undo());
        show("undo", undo());
    }
}
