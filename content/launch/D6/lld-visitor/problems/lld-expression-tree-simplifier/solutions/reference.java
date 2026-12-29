import java.io.*;
import java.util.*;

interface ExprVisitor {
    Expr visitNum(Num node);
    Expr visitVar(Var node);
    Expr visitAdd(Add node);
    Expr visitMul(Mul node);
}

interface Expr {
    Expr accept(ExprVisitor visitor);
    default long number() { return -1; }
}

class Num implements Expr {
    private final long value;

    Num(long value) { this.value = value; }

    long value() { return value; }
    public long number() { return value; }
    public Expr accept(ExprVisitor visitor) { return visitor.visitNum(this); }
    public String toString() { return "" + value; }
}

class Var implements Expr {
    private final String name;

    Var(String name) { this.name = name; }

    String name() { return name; }
    public Expr accept(ExprVisitor visitor) { return visitor.visitVar(this); }
    public String toString() { return name; }
}

class Add implements Expr {
    private final Expr left, right;

    Add(Expr left, Expr right) {
        this.left = left;
        this.right = right;
    }

    Expr left() { return left; }
    Expr right() { return right; }
    public Expr accept(ExprVisitor visitor) { return visitor.visitAdd(this); }
    public String toString() { return "(" + left + "+" + right + ")"; }
}

class Mul implements Expr {
    private final Expr left, right;

    Mul(Expr left, Expr right) {
        this.left = left;
        this.right = right;
    }

    Expr left() { return left; }
    Expr right() { return right; }
    public Expr accept(ExprVisitor visitor) { return visitor.visitMul(this); }
    public String toString() { return "(" + left + "*" + right + ")"; }
}

class Rebuild implements ExprVisitor {
    public Expr visitNum(Num node) { return node; }

    public Expr visitVar(Var node) { return node; }

    public Expr visitAdd(Add node) {
        return joinAdd(node, node.left().accept(this), node.right().accept(this));
    }

    public Expr visitMul(Mul node) {
        return joinMul(node, node.left().accept(this), node.right().accept(this));
    }

    protected Expr joinAdd(Add node, Expr left, Expr right) {
        return left == node.left() && right == node.right() ? node : new Add(left, right);
    }

    protected Expr joinMul(Mul node, Expr left, Expr right) {
        return left == node.left() && right == node.right() ? node : new Mul(left, right);
    }
}

class Replace extends Rebuild {
    private final String name;
    private final Expr expr;

    Replace(String name, Expr expr) {
        this.name = name;
        this.expr = expr;
    }

    @Override
    public Expr visitVar(Var node) { return node.name().equals(name) ? expr : node; }
}

class Simplify extends Rebuild {
    @Override
    protected Expr joinAdd(Add node, Expr left, Expr right) {
        long a = left.number(), b = right.number();
        if (a >= 0 && b >= 0) return new Num(a + b);
        if (a == 0) return right;
        if (b == 0) return left;
        return super.joinAdd(node, left, right);
    }

    @Override
    protected Expr joinMul(Mul node, Expr left, Expr right) {
        long a = left.number(), b = right.number();
        if (a >= 0 && b >= 0) return new Num(a * b);
        if (a == 0 || b == 0) return new Num(0);
        if (a == 1) return right;
        if (b == 1) return left;
        return super.joinMul(node, left, right);
    }
}

// ---- The program around your classes. ----
class Raise extends Rebuild {
    private final long step;

    Raise(long step) { this.step = step; }

    @Override
    public Expr visitNum(Num node) { return new Num(node.value() + step); }
}

public class Main {
    public static void main(String[] args) throws IOException {
        In in = new In();
        StringBuilder out = new StringBuilder();
        Map<String, Expr> saved = new HashMap<>();
        for (int q = in.nextInt(); q > 0; q--) {
            String name = in.next(), s = in.next();
            Expr old = saved.get(s), result = null;
            switch (name) {
                case "num" -> saved.put(s, new Num(in.nextLong()));
                case "var" -> saved.put(s, new Var(in.next()));
                case "add" -> saved.put(s, new Add(saved.get(in.next()), saved.get(in.next())));
                case "mul" -> saved.put(s, new Mul(saved.get(in.next()), saved.get(in.next())));
                case "show" -> out.append(old).append('\n');
                case "simplify" -> result = old.accept(new Simplify());
                case "replace" -> result = old.accept(new Replace(in.next(), saved.get(in.next())));
                case "raise" -> result = old.accept(new Raise(in.nextLong()));
                default -> result = old.accept(new Replace(in.next(), new Num(in.nextLong())))
                        .accept(new Simplify());
            }
            if (result != null) out.append(result).append(result == old ? " same" : " new").append('\n');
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
