#include <bits/stdc++.h>
using namespace std;

class Book;
class Fruit;
class Lamp;

struct Visitor {
    virtual ~Visitor() = default;
    virtual void visitBook(const Book& book) = 0;
    virtual void visitFruit(const Fruit& fruit) = 0;
    virtual void visitLamp(const Lamp& lamp) = 0;
};

struct Item {
    virtual ~Item() = default;
    virtual void accept(Visitor& visitor) const = 0;
};

class Book : public Item {
    string name_;
    long long price_, pages_;

public:
    Book(string name, long long price, long long pages) : name_(name), price_(price), pages_(pages) {}
    const string& name() const { return name_; }
    long long price() const { return price_; }
    long long pages() const { return pages_; }
    void accept(Visitor& visitor) const override { visitor.visitBook(*this); }
};

class Fruit : public Item {
    string name_;
    long long perKilo_, grams_;

public:
    Fruit(string name, long long perKilo, long long grams) : name_(name), perKilo_(perKilo), grams_(grams) {}
    const string& name() const { return name_; }
    long long perKilo() const { return perKilo_; }
    long long grams() const { return grams_; }
    void accept(Visitor& visitor) const override { visitor.visitFruit(*this); }
};

class Lamp : public Item {
    string name_;
    long long price_, grams_, watts_;

public:
    Lamp(string name, long long price, long long grams, long long watts)
        : name_(name), price_(price), grams_(grams), watts_(watts) {}
    const string& name() const { return name_; }
    long long price() const { return price_; }
    long long grams() const { return grams_; }
    long long watts() const { return watts_; }
    void accept(Visitor& visitor) const override { visitor.visitLamp(*this); }
};

class Cart {
    vector<shared_ptr<Item>> items;

public:
    void add(shared_ptr<Item> item) { items.push_back(move(item)); }
    void visit(Visitor& visitor) const {
        for (const auto& item : items) item->accept(visitor);
    }
};

class TaxVisitor : public Visitor {
    long long sum = 0;

public:
    void visitBook(const Book&) override {}
    void visitFruit(const Fruit& fruit) override { sum += fruit.perKilo() * fruit.grams() / 1000 * 5 / 100; }
    void visitLamp(const Lamp& lamp) override { sum += lamp.price() * 18 / 100; }
    long long total() const { return sum; }
};

class WeightVisitor : public Visitor {
    long long sum = 0;

public:
    void visitBook(const Book& book) override { sum += 100 + 3 * book.pages(); }
    void visitFruit(const Fruit& fruit) override { sum += fruit.grams(); }
    void visitLamp(const Lamp& lamp) override { sum += lamp.grams(); }
    long long total() const { return sum; }
};

class LabelVisitor : public Visitor {
    vector<string> all;

public:
    void visitBook(const Book& book) override { all.push_back("book:" + book.name()); }
    void visitFruit(const Fruit& fruit) override {
        all.push_back("fruit:" + fruit.name() + ":" + to_string(fruit.grams()) + "g");
    }
    void visitLamp(const Lamp& lamp) override {
        all.push_back("lamp:" + lamp.name() + ":" + to_string(lamp.watts()) + "w");
    }
    vector<string> labels() const { return all; }
};

// ---- The program around your classes. ----
struct CostVisitor : public Visitor {
    long long sum = 0;
    void visitBook(const Book& book) override { sum += book.price(); }
    void visitFruit(const Fruit& fruit) override { sum += fruit.perKilo() * fruit.grams() / 1000; }
    void visitLamp(const Lamp& lamp) override { sum += lamp.price(); }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Cart>> carts;
    auto cart = carts["main"] = make_shared<Cart>();
    while (q--) {
        string word, name;
        long long a, b, c;
        cin >> word;
        if (word == "cart") {
            cin >> name;
            if (!carts.count(name)) carts[name] = make_shared<Cart>();
            cart = carts[name];
        } else if (word == "book") {
            cin >> name >> a >> b;
            cart->add(make_shared<Book>(name, a, b));
        } else if (word == "fruit") {
            cin >> name >> a >> b;
            cart->add(make_shared<Fruit>(name, a, b));
        } else if (word == "lamp") {
            cin >> name >> a >> b >> c;
            cart->add(make_shared<Lamp>(name, a, b, c));
        } else if (word == "tax") {
            TaxVisitor visitor;
            cart->visit(visitor);
            cout << visitor.total() << "\n";
        } else if (word == "weight" || word == "truck") {
            WeightVisitor visitor;
            if (word == "weight") cart->visit(visitor);
            else for (auto& one : carts) one.second->visit(visitor);
            cout << visitor.total() << "\n";
        } else if (word == "cost") {
            CostVisitor visitor;
            cart->visit(visitor);
            cout << visitor.sum << "\n";
        } else {
            LabelVisitor visitor;
            cart->visit(visitor);
            string line;
            for (const string& label : visitor.labels()) line += (line.empty() ? "" : " ") + label;
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
