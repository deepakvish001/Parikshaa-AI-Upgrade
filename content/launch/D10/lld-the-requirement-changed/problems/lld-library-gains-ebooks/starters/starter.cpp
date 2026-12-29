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

class PaperBook : public Item {
    string name;

public:
    int copies;
    PaperBook(const string& title, int copies) : name(title), copies(copies) {}
    string title() const override { return name; }
    shared_ptr<Loan> lend(int day) override { return nullptr; } // TODO: new, today the library does this
};

class Ebook : public Item {
    string name;

public:
    Ebook(const string& title, int seats, int total) : name(title) {} // new
    string title() const override { return name; }
    shared_ptr<Loan> lend(int day) override { return nullptr; } // new
};

// Today: every item is a paper book, and the library counts its copies.
class Library {
    int limit;
    map<string, shared_ptr<PaperBook>> books;
    map<string, vector<pair<string, int>>> dueDays; // member -> (title, due day)

public:
    explicit Library(int limit) : limit(limit) {}
    bool addItem(shared_ptr<Item> item) {
        shared_ptr<PaperBook> book = dynamic_pointer_cast<PaperBook>(item);
        if (!book || books.count(item->title())) return false;
        books[item->title()] = book;
        return true;
    }

    string lend(const string& member, const string& title, int day) {
        if (!books.count(title)) return "unknown";
        vector<pair<string, int>>& mine = dueDays[member];
        for (auto& loan : mine) if (loan.first == title) return "has";
        if ((int)mine.size() >= limit) return "limit";
        for (auto& loan : mine) if (loan.second < day) return "late";
        if (books[title]->copies == 0) return "none";
        books[title]->copies--;
        mine.push_back({title, day + 14});
        return "ok";
    }

    int giveBack(const string& member, const string& title, int day) {
        vector<pair<string, int>>& mine = dueDays[member];
        for (size_t i = 0; i < mine.size(); i++) {
            if (mine[i].first != title) continue;
            int due = mine[i].second;
            mine.erase(mine.begin() + i);
            books[title]->copies++;
            return day > due ? 2 * (day - due) : 0;
        }
        return -1;
    }

    vector<string> loans(const string& member, int day) {
        vector<string> answer;
        for (auto& loan : dueDays[member]) answer.push_back(loan.first + ":" + to_string(loan.second));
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
