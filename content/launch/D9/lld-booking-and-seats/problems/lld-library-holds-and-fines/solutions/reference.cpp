#include <bits/stdc++.h>
using namespace std;

struct FinePolicy {
    virtual ~FinePolicy() = default;
    virtual int fine(int daysLate) const = 0;
};

class DailyFine : public FinePolicy {
    int perDay, cap;

public:
    DailyFine(int perDay, int cap) : perDay(perDay), cap(cap) {}
    int fine(int daysLate) const override { return min(cap, perDay * daysLate); }
};

class Title {
    int shelf = 0;
    vector<string> keptFor, line;

    static bool has(const vector<string>& list, const string& member) {
        return find(list.begin(), list.end(), member) != list.end();
    }
    static bool take(vector<string>& list, const string& member) {
        auto it = find(list.begin(), list.end(), member);
        if (it == list.end()) return false;
        list.erase(it);
        return true;
    }

public:
    void arrive() {
        if (line.empty()) shelf++;
        else {
            keptFor.push_back(line.front());
            line.erase(line.begin());
        }
    }
    bool giveTo(const string& member) {
        if (take(keptFor, member)) return true;
        if (shelf == 0) return false;
        shelf--;
        return true;
    }
    int join(const string& member) {
        if (shelf > 0 || has(keptFor, member) || has(line, member)) return 0;
        line.push_back(member);
        return (int)line.size();
    }
    bool leave(const string& member) {
        if (!take(keptFor, member)) return take(line, member);
        arrive();
        return true;
    }
    const vector<string>& waiting() const { return line; }
    const vector<string>& kept() const { return keptFor; }
};

class Library {
    shared_ptr<FinePolicy> policy;
    int loanDays, limit;
    map<string, Title> titles;
    map<string, map<string, int>> loans;
    map<string, int> debts;

public:
    Library(shared_ptr<FinePolicy> policy, int loanDays, int limit)
        : policy(move(policy)), loanDays(loanDays), limit(limit) {}
    void addCopies(const string& title, int count) {
        Title& t = titles[title];
        while (count--) t.arrive();
    }
    string borrow(const string& member, const string& title, int day) {
        auto& mine = loans[member];
        if (!titles.count(title)) return "unknown";
        if (mine.count(title)) return "has";
        if (debts[member] > 0) return "owes";
        if ((int)mine.size() >= limit) return "limit";
        if (!titles[title].giveTo(member)) return "none";
        mine[title] = day + loanDays;
        return "ok";
    }
    int hold(const string& member, const string& title) {
        if (!titles.count(title) || loans[member].count(title)) return 0;
        return titles[title].join(member);
    }
    int giveBack(const string& member, const string& title, int day) {
        auto& mine = loans[member];
        auto it = mine.find(title);
        if (it == mine.end()) return -1;
        int late = day - it->second;
        mine.erase(it);
        titles[title].arrive();
        int fine = late > 0 ? policy->fine(late) : 0;
        debts[member] += fine;
        return fine;
    }
    bool dropHold(const string& member, const string& title) {
        return titles.count(title) && titles[title].leave(member);
    }
    int pay(const string& member, int amount) {
        int& debt = debts[member];
        return debt = max(0, debt - amount);
    }
    vector<string> waiting(const string& title) const {
        return titles.count(title) ? titles.at(title).waiting() : vector<string>{};
    }
    vector<string> kept(const string& title) const {
        return titles.count(title) ? titles.at(title).kept() : vector<string>{};
    }
};

// ---- The program around your classes. ----
class LumpFine : public FinePolicy {
    int amount;

public:
    explicit LumpFine(int amount) : amount(amount) {}
    int fine(int) const override { return amount; }
};

string show(const vector<string>& list) {
    string text;
    for (const string& x : list) text += (text.empty() ? "" : " ") + x;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<Library>> libraries;
    while (q--) {
        string name, key, a, b;
        int n, m;
        cin >> name >> key;
        auto& lib = libraries[key];
        if (name == "open") {
            int x, y;
            cin >> n >> m >> a >> x;
            shared_ptr<FinePolicy> policy = make_shared<LumpFine>(x);
            if (a == "daily") { cin >> y; policy = make_shared<DailyFine>(x, y); }
            lib = make_unique<Library>(policy, n, m);
            continue;
        }
        cin >> a;
        if (name == "copies") { cin >> n; lib->addCopies(a, n); continue; }
        if (name == "borrow") { cin >> b >> n; cout << lib->borrow(a, b, n); }
        else if (name == "back") { cin >> b >> n; cout << lib->giveBack(a, b, n); }
        else if (name == "hold") { cin >> b; cout << lib->hold(a, b); }
        else if (name == "drop") { cin >> b; cout << (lib->dropHold(a, b) ? "yes" : "no"); }
        else if (name == "pay") { cin >> n; cout << lib->pay(a, n); }
        else cout << show(name == "line" ? lib->waiting(a) : lib->kept(a));
        cout << "\n";
    }
}
