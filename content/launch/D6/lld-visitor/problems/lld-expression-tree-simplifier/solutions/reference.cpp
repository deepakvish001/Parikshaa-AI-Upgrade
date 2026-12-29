#include <bits/stdc++.h>
using namespace std;

struct Expr;
class Num;
class Var;
class Add;
class Mul;
using ExprPtr = shared_ptr<const Expr>;

struct ExprVisitor {
    virtual ~ExprVisitor() = default;
    virtual ExprPtr visitNum(shared_ptr<const Num> node) = 0;
    virtual ExprPtr visitVar(shared_ptr<const Var> node) = 0;
    virtual ExprPtr visitAdd(shared_ptr<const Add> node) = 0;
    virtual ExprPtr visitMul(shared_ptr<const Mul> node) = 0;
};

struct Expr : enable_shared_from_this<Expr> {
    virtual ~Expr() = default;
    virtual ExprPtr accept(ExprVisitor& visitor) const = 0;
    virtual long long number() const { return -1; }
    virtual string text() const = 0;

protected:
    template <class T>
    shared_ptr<const T> self() const { return static_pointer_cast<const T>(shared_from_this()); }
};

class Num : public Expr {
    long long value_;

public:
    explicit Num(long long value) : value_(value) {}
    long long value() const { return value_; }
    long long number() const override { return value_; }
    ExprPtr accept(ExprVisitor& visitor) const override { return visitor.visitNum(self<Num>()); }
    string text() const override { return to_string(value_); }
};

class Var : public Expr {
    string name_;

public:
    explicit Var(string name) : name_(name) {}
    const string& name() const { return name_; }
    ExprPtr accept(ExprVisitor& visitor) const override { return visitor.visitVar(self<Var>()); }
    string text() const override { return name_; }
};

class Add : public Expr {
    ExprPtr left_, right_;

public:
    Add(ExprPtr left, ExprPtr right) : left_(left), right_(right) {}
    const ExprPtr& left() const { return left_; }
    const ExprPtr& right() const { return right_; }
    ExprPtr accept(ExprVisitor& visitor) const override { return visitor.visitAdd(self<Add>()); }
    string text() const override { return "(" + left_->text() + "+" + right_->text() + ")"; }
};

class Mul : public Expr {
    ExprPtr left_, right_;

public:
    Mul(ExprPtr left, ExprPtr right) : left_(left), right_(right) {}
    const ExprPtr& left() const { return left_; }
    const ExprPtr& right() const { return right_; }
    ExprPtr accept(ExprVisitor& visitor) const override { return visitor.visitMul(self<Mul>()); }
    string text() const override { return "(" + left_->text() + "*" + right_->text() + ")"; }
};

class Rebuild : public ExprVisitor {
public:
    ExprPtr visitNum(shared_ptr<const Num> node) override { return node; }
    ExprPtr visitVar(shared_ptr<const Var> node) override { return node; }
    ExprPtr visitAdd(shared_ptr<const Add> node) override {
        ExprPtr left = node->left()->accept(*this);
        ExprPtr right = node->right()->accept(*this);
        return joinAdd(node, left, right);
    }
    ExprPtr visitMul(shared_ptr<const Mul> node) override {
        ExprPtr left = node->left()->accept(*this);
        ExprPtr right = node->right()->accept(*this);
        return joinMul(node, left, right);
    }

protected:
    virtual ExprPtr joinAdd(shared_ptr<const Add> node, ExprPtr left, ExprPtr right) {
        if (left == node->left() && right == node->right()) return node;
        return make_shared<Add>(left, right);
    }
    virtual ExprPtr joinMul(shared_ptr<const Mul> node, ExprPtr left, ExprPtr right) {
        if (left == node->left() && right == node->right()) return node;
        return make_shared<Mul>(left, right);
    }
};

class Replace : public Rebuild {
    string name;
    ExprPtr expr;

public:
    Replace(string name, ExprPtr expr) : name(name), expr(expr) {}
    ExprPtr visitVar(shared_ptr<const Var> node) override {
        if (node->name() == name) return expr;
        return node;
    }
};

class Simplify : public Rebuild {
protected:
    ExprPtr joinAdd(shared_ptr<const Add> node, ExprPtr left, ExprPtr right) override {
        long long a = left->number(), b = right->number();
        if (a >= 0 && b >= 0) return make_shared<Num>(a + b);
        if (a == 0) return right;
        if (b == 0) return left;
        return Rebuild::joinAdd(node, left, right);
    }
    ExprPtr joinMul(shared_ptr<const Mul> node, ExprPtr left, ExprPtr right) override {
        long long a = left->number(), b = right->number();
        if (a >= 0 && b >= 0) return make_shared<Num>(a * b);
        if (a == 0 || b == 0) return make_shared<Num>(0);
        if (a == 1) return right;
        if (b == 1) return left;
        return Rebuild::joinMul(node, left, right);
    }
};

// ---- The program around your classes. ----
class Raise : public Rebuild {
    long long step;

public:
    explicit Raise(long long step) : step(step) {}
    ExprPtr visitNum(shared_ptr<const Num> node) override { return make_shared<Num>(node->value() + step); }
};

int main() {
    int q;
    cin >> q;
    map<string, ExprPtr> saved;
    while (q--) {
        string name, s, a, b;
        long long n;
        cin >> name >> s;
        ExprPtr old = saved[s], result;
        if (name == "num") {
            cin >> n;
            saved[s] = make_shared<Num>(n);
        } else if (name == "var") {
            cin >> a;
            saved[s] = make_shared<Var>(a);
        } else if (name == "add") {
            cin >> a >> b;
            saved[s] = make_shared<Add>(saved[a], saved[b]);
        } else if (name == "mul") {
            cin >> a >> b;
            saved[s] = make_shared<Mul>(saved[a], saved[b]);
        } else if (name == "show") {
            cout << old->text() << "\n";
        } else if (name == "simplify") {
            Simplify v;
            result = old->accept(v);
        } else if (name == "replace") {
            cin >> a >> b;
            Replace v(a, saved[b]);
            result = old->accept(v);
        } else if (name == "raise") {
            cin >> n;
            Raise v(n);
            result = old->accept(v);
        } else {
            cin >> a >> n;
            Replace v(a, make_shared<Num>(n));
            Simplify w;
            result = old->accept(v)->accept(w);
        }
        if (result) cout << result->text() << (result == old ? " same" : " new") << "\n";
    }
}
