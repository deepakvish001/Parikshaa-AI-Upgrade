#include <bits/stdc++.h>
using namespace std;

struct Loan {
    virtual ~Loan() = default;
    virtual int due() const = 0;
    virtual bool isOpen(int day) const = 0;
    virtual int giveBack(int day) = 0;
};

struct Item {
    virtual ~Item() = default;
    virtual string title() const = 0;
    virtual shared_ptr<Loan> lend(int day) = 0;
};

class PaperLoan : public Loan {
    int due_;
    bool back = false;

public:
    explicit PaperLoan(int due) : due_(due) {}
    int due() const override { return due_; }
    bool isOpen(int) const override { return !back; }
    int giveBack(int day) override {
        back = true;
        return 2 * max(0, day - due_);
    }
};

class EbookLoan : public Loan {
    int due_;
    bool back = false;

public:
    explicit EbookLoan(int due) : due_(due) {}
    int due() const override { return due_; }
    bool isOpen(int day) const override { return !back && day <= due_; }
    int giveBack(int) override {
        back = true;
        return 0;
    }
};

class OpenLoans {
    vector<shared_ptr<Loan>> loans;

public:
    int count(int day) {
        loans.erase(remove_if(loans.begin(), loans.end(), [&](const auto& loan) { return !loan->isOpen(day); }), loans.end());
        return loans.size();
    }
    shared_ptr<Loan> add(shared_ptr<Loan> loan) {
        loans.push_back(loan);
        return loan;
    }
};

class PaperBook : public Item {
    string name;
    int copies;
    OpenLoans out;

public:
    PaperBook(const string& title, int copies) : name(title), copies(copies) {}
    string title() const override { return name; }
    shared_ptr<Loan> lend(int day) override {
        if (out.count(day) >= copies) return nullptr;
        return out.add(make_shared<PaperLoan>(day + 14));
    }
};

class Ebook : public Item {
    string name;
    int seats, left;
    OpenLoans readers;

public:
    Ebook(const string& title, int seats, int total) : name(title), seats(seats), left(total) {}
    string title() const override { return name; }
    shared_ptr<Loan> lend(int day) override {
        if (readers.count(day) >= seats || left == 0) return nullptr;
        left--;
        return readers.add(make_shared<EbookLoan>(day + 7));
    }
};

class Library {
    struct Held {
        string title;
        shared_ptr<Loan> loan;
    };
    int limit;
    map<string, shared_ptr<Item>> items;
    map<string, vector<Held>> held;

    vector<Held>& open(const string& member, int day) {
        vector<Held>& mine = held[member];
        mine.erase(remove_if(mine.begin(), mine.end(), [&](const Held& h) { return !h.loan->isOpen(day); }), mine.end());
        return mine;
    }

public:
    explicit Library(int limit) : limit(limit) {}
    bool addItem(shared_ptr<Item> item) { return items.emplace(item->title(), item).second; }
    string lend(const string& member, const string& title, int day) {
        auto found = items.find(title);
        if (found == items.end()) return "unknown";
        vector<Held>& mine = open(member, day);
        for (const Held& h : mine) if (h.title == title) return "has";
        if ((int)mine.size() >= limit) return "limit";
        for (const Held& h : mine) if (h.loan->due() < day) return "late";
        shared_ptr<Loan> loan = found->second->lend(day);
        if (!loan) return "none";
        mine.push_back({title, loan});
        return "ok";
    }
    int giveBack(const string& member, const string& title, int day) {
        for (const Held& h : open(member, day)) if (h.title == title) return h.loan->giveBack(day);
        return -1;
    }
    vector<string> loans(const string& member, int day) {
        vector<string> answer;
        for (const Held& h : open(member, day)) answer.push_back(h.title + ":" + to_string(h.loan->due()));
        return answer;
    }
};

// ---- The program around your classes. ----
struct GameLoan : Loan {
    int last;
    bool out = true;
    explicit GameLoan(int due) : last(due) {}
    int due() const override { return last; }
    bool isOpen(int) const override { return out; }
    int giveBack(int day) override {
        out = false;
        return day > last ? 10 : 0;
    }
};

class BoardGame : public Item {
    string name;
    shared_ptr<GameLoan> loan;

public:
    explicit BoardGame(const string& title) : name(title) {}
    string title() const override { return name; }
    shared_ptr<Loan> lend(int day) override {
        if (loan && loan->out) return nullptr;
        loan = make_shared<GameLoan>(day + 3);
        return loan;
    }
};

int main() {
    int q;
    cin >> q;
    unique_ptr<Library> library;
    while (q--) {
        string name, word, title;
        int a, b;
        cin >> name;
        if (name == "library") {
            cin >> a;
            library = make_unique<Library>(a);
            continue;
        }
        cin >> word;
        if (name == "lend") {
            cin >> title >> a;
            cout << library->lend(word, title, a);
        } else if (name == "back") {
            cin >> title >> a;
            cout << library->giveBack(word, title, a);
        } else if (name == "loans") {
            cin >> a;
            vector<string> loans = library->loans(word, a);
            if (loans.empty()) cout << "-";
            for (size_t i = 0; i < loans.size(); i++) cout << (i ? " " : "") << loans[i];
        } else {
            shared_ptr<Item> item;
            if (name == "paper") { cin >> a; item = make_shared<PaperBook>(word, a); }
            else if (name == "ebook") { cin >> a >> b; item = make_shared<Ebook>(word, a, b); }
            else item = make_shared<BoardGame>(word);
            cout << (library->addItem(item) ? "yes" : "no");
        }
        cout << "\n";
    }
}
