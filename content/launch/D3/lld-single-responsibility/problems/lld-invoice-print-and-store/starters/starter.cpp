#include <bits/stdc++.h>
using namespace std;

struct Item {
    string name;
    long long price, quantity;
};

class Invoice;

struct Printer {
    virtual ~Printer() = default;
    virtual string text(const Invoice& invoice) const = 0;
};

// The old class: it counts, writes and stores.
class Invoice {
    int no;
    vector<Item> list;

public:
    explicit Invoice(int number) : no(number) {}
    void addItem(const string& name, long long price, long long quantity) { list.push_back({name, price, quantity}); }
    int number() const { return no; }
    const vector<Item>& items() const { return list; }
    long long total() const {
        long long sum = 0;
        for (const auto& i : list) sum += i.price * i.quantity;
        return sum;
    }

    inline static map<int, string> shelf;
    string paperText() const {
        string rows;
        for (const auto& i : list) {
            if (!rows.empty()) rows += ", ";
            rows += i.name + " " + to_string(i.quantity) + "x" + to_string(i.price);
        }
        return "bill " + to_string(no) + ": " + (rows.empty() ? "empty" : rows) + " = " + to_string(total());
    }

    void savePaper() const { shelf[no] = paperText(); }
};

class PaperPrinter : public Printer {
public:
    string text(const Invoice& invoice) const override { return ""; } // TODO: the text belongs here
};

class InvoiceStore {
public:
    explicit InvoiceStore(shared_ptr<Printer> printer) {}
    void save(const Invoice& invoice) {}
    string find(int number) const { return "none"; }
};

// ---- The program around your classes. ----
class SmsPrinter : public Printer {
public:
    string text(const Invoice& invoice) const override {
        return "sms " + to_string(invoice.number()) + ": " + to_string(invoice.items().size()) + " items, " +
               to_string(invoice.total()) + " rupees";
    }
};

int main() {
    int q, number;
    cin >> q;
    map<string, shared_ptr<Printer>> printers{{"paper", make_shared<PaperPrinter>()}, {"sms", make_shared<SmsPrinter>()}};
    map<string, InvoiceStore> stores;
    for (auto& [kind, printer] : printers) stores.emplace(kind, InvoiceStore(printer));
    Invoice invoice(0);
    while (q--) {
        string name, word;
        long long price, quantity;
        cin >> name;
        if (name == "open") { cin >> number; invoice = Invoice(number); }
        else if (name == "item") { cin >> word >> price >> quantity; invoice.addItem(word, price, quantity); }
        else if (name == "total") cout << invoice.total() << "\n";
        else if (name == "save") { cin >> word; stores.at(word).save(invoice); }
        else if (name == "find") { cin >> word >> number; cout << stores.at(word).find(number) << "\n"; }
        else cout << printers[name]->text(invoice) << "\n";
    }
}
