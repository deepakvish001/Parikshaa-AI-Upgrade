#include <bits/stdc++.h>
using namespace std;

struct Plan {
    virtual ~Plan() = default;
    virtual int cost(int price) const = 0;
};

class Mess {
public:
    Mess(int days, int least) {} // TODO
    bool addDish(const string& dish, int price) { return false; }
    bool setPrice(const string& dish, int price) { return false; }
    bool join(const string& student, shared_ptr<Plan> plan) { return false; }
    bool setMenu(int day, const string& dish) { return false; }
    bool vote(const string& student, int day, const string& dish) { return false; }
    string closeVote(int day) { return ""; }
    string applyLeave(const string& student, int from, int to) { return ""; }
    bool comeBack(const string& student) { return false; }
    int endDay() { return 0; }
    vector<string> sheet(const string& student) const { return {}; }
    int bill(const string& student) const { return 0; }
};

// ---- The program around your classes. ----
struct FullPlan : Plan {
    int cost(int price) const override { return price; }
};

struct LessPlan : Plan {
    int percent;
    explicit LessPlan(int percent) : percent(percent) {}
    int cost(int price) const override { return price - price * percent / 100; }
};

struct CapPlan : Plan {
    int rupees;
    explicit CapPlan(int rupees) : rupees(rupees) {}
    int cost(int price) const override { return min(price, rupees); }
};

string say(bool b) { return b ? "yes" : "no"; }

int main() {
    int q;
    cin >> q;
    unique_ptr<Mess> mess;
    while (q--) {
        string name, s, t;
        int a, b;
        cin >> name;
        if (name == "mess") {
            cin >> a >> b;
            mess = make_unique<Mess>(a, b);
            continue;
        }
        if (name == "dish") { cin >> s >> a; cout << say(mess->addDish(s, a)); }
        else if (name == "price") { cin >> s >> a; cout << say(mess->setPrice(s, a)); }
        else if (name == "join") {
            cin >> s >> t >> a;
            shared_ptr<Plan> plan;
            if (t == "full") plan = make_shared<FullPlan>();
            else if (t == "less") plan = make_shared<LessPlan>(a);
            else plan = make_shared<CapPlan>(a);
            cout << say(mess->join(s, plan));
        }
        else if (name == "menu") { cin >> a >> s; cout << say(mess->setMenu(a, s)); }
        else if (name == "vote") { cin >> s >> a >> t; cout << say(mess->vote(s, a, t)); }
        else if (name == "close") { cin >> a; cout << mess->closeVote(a); }
        else if (name == "leave") { cin >> s >> a >> b; cout << mess->applyLeave(s, a, b); }
        else if (name == "back") { cin >> s; cout << say(mess->comeBack(s)); }
        else if (name == "night") cout << mess->endDay();
        else if (name == "bill") { cin >> s; cout << mess->bill(s); }
        else {
            cin >> s;
            string row;
            for (const auto& x : mess->sheet(s)) row += (row.empty() ? "" : " ") + x;
            cout << (row.empty() ? "-" : row);
        }
        cout << "\n";
    }
}
