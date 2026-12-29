#include <bits/stdc++.h>
using namespace std;

struct Plan {
    virtual ~Plan() = default;
    virtual int cost(int price) const = 0;
};

class Member {
    shared_ptr<Plan> plan;
    int since;
    vector<pair<int, int>> leaves;

    int leaveAt(int day) const {
        for (size_t i = 0; i < leaves.size(); i++)
            if (leaves[i].first <= day && day <= leaves[i].second) return (int)i;
        return -1;
    }

public:
    Member(shared_ptr<Plan> plan, int since) : plan(move(plan)), since(since) {}
    int cost(int price) const { return plan->cost(price); }
    bool away(int day) const { return leaveAt(day) >= 0; }
    bool eats(int day) const { return day >= since && !away(day); }
    bool clashes(int from, int to) const {
        for (const auto& x : leaves)
            if (x.first <= to && from <= x.second) return true;
        return false;
    }
    void addLeave(int from, int to) { leaves.push_back({from, to}); }
    void cutLeave(int today, int least) {
        int at = leaveAt(today), from = leaves[at].first;
        leaves.erase(leaves.begin() + at);
        if (today - from >= least) addLeave(from, today - 1);
    }
};

class Mess {
    struct Served {
        int day;
        string dish;
        int price;
    };
    int days, least, today = 1;
    vector<string> dishes;
    map<string, int> prices;
    map<string, Member> members;
    map<int, string> menu;
    map<int, map<string, string>> votes;
    vector<Served> served;

    bool open(int day) const { return today <= day && day <= days; }

public:
    Mess(int days, int least) : days(days), least(least) {}
    bool addDish(const string& dish, int price) {
        if (!prices.emplace(dish, price).second) return false;
        dishes.push_back(dish);
        return true;
    }
    bool setPrice(const string& dish, int price) {
        if (!prices.count(dish)) return false;
        prices[dish] = price;
        return true;
    }
    bool join(const string& student, shared_ptr<Plan> plan) {
        return members.emplace(student, Member(move(plan), today)).second;
    }
    bool setMenu(int day, const string& dish) {
        if (!prices.count(dish) || !open(day)) return false;
        menu[day] = dish;
        return true;
    }
    bool vote(const string& student, int day, const string& dish) {
        if (!members.count(student) || !prices.count(dish) || !open(day)) return false;
        votes[day][student] = dish;
        return true;
    }
    string closeVote(int day) {
        if (!open(day)) return "-";
        map<string, int> tally;
        for (const auto& v : votes[day])
            if (members.at(v.first).eats(day)) tally[v.second]++;
        votes.erase(day);
        string best = "-";
        int most = 0;
        for (const auto& dish : dishes)
            if (tally[dish] > most) {
                most = tally[dish];
                best = dish;
            }
        if (most > 0) menu[day] = best;
        return best;
    }
    string applyLeave(const string& student, int from, int to) {
        auto it = members.find(student);
        if (it == members.end()) return "unknown";
        if (from < today || from > to || to > days) return "days";
        if (to - from + 1 < least) return "short";
        if (it->second.clashes(from, to)) return "clash";
        it->second.addLeave(from, to);
        return "ok";
    }
    bool comeBack(const string& student) {
        auto it = members.find(student);
        if (it == members.end() || !it->second.away(today)) return false;
        it->second.cutLeave(today, least);
        return true;
    }
    int endDay() {
        if (today > days) return -1;
        int day = today++, plates = 0;
        if (!menu.count(day)) return 0;
        served.push_back({day, menu[day], prices[menu[day]]});
        for (const auto& m : members) plates += m.second.eats(day);
        return plates;
    }
    vector<string> sheet(const string& student) const {
        vector<string> rows;
        auto it = members.find(student);
        if (it == members.end()) return rows;
        for (const auto& s : served)
            if (it->second.eats(s.day))
                rows.push_back(to_string(s.day) + ":" + s.dish + ":" + to_string(it->second.cost(s.price)));
        return rows;
    }
    int bill(const string& student) const {
        auto it = members.find(student);
        if (it == members.end()) return -1;
        int sum = 0;
        for (const auto& s : served)
            if (it->second.eats(s.day)) sum += it->second.cost(s.price);
        return sum;
    }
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
