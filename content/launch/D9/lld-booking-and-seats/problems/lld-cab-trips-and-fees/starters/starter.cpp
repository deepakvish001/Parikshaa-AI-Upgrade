#include <bits/stdc++.h>
using namespace std;

struct MatchRule {
    virtual ~MatchRule() = default;
    virtual long long score(long long distance, long long trips) const = 0;
};

class CabService {
public:
    explicit CabService(shared_ptr<MatchRule> rule) {} // TODO
    bool addCab(const string& cab, int x, int y) { return false; }
    int request(const string& rider, int x, int y, int now) { return 0; }
    bool arrive(int trip) { return false; }
    bool start(int trip) { return false; }
    long long finish(int trip, int x, int y) { return 0; }
    long long cancel(int trip, int now) { return 0; }
    bool giveUp(int trip, int now) { return false; }
    string show(int trip) const { return ""; }
    long long owes(const string& rider) const { return 0; }
};

// ---- The program around your classes. ----
struct Near : MatchRule {
    long long score(long long distance, long long) const override { return distance; }
};

class Fair : public MatchRule {
    int k;

public:
    explicit Fair(int k) : k(k) {}
    long long score(long long distance, long long trips) const override { return distance + k * trips; }
};

int main() {
    int q;
    cin >> q;
    vector<shared_ptr<CabService>> services{make_shared<CabService>(make_shared<Near>())};
    auto service = services[0];
    auto word = [](bool ok) { return ok ? "yes" : "no"; };
    while (q--) {
        string name, who;
        int a, b, c;
        cin >> name;
        if (name == "near") services.push_back(service = make_shared<CabService>(make_shared<Near>()));
        else if (name == "fair") { cin >> a; services.push_back(service = make_shared<CabService>(make_shared<Fair>(a))); }
        else if (name == "use") { cin >> a; service = services[a - 1]; }
        else if (name == "cab") { cin >> who >> a >> b; cout << word(service->addCab(who, a, b)) << "\n"; }
        else if (name == "request") { cin >> who >> a >> b >> c; cout << service->request(who, a, b, c) << "\n"; }
        else if (name == "arrive") { cin >> a; cout << word(service->arrive(a)) << "\n"; }
        else if (name == "start") { cin >> a; cout << word(service->start(a)) << "\n"; }
        else if (name == "finish") { cin >> a >> b >> c; cout << service->finish(a, b, c) << "\n"; }
        else if (name == "cancel") { cin >> a >> b; cout << service->cancel(a, b) << "\n"; }
        else if (name == "giveup") { cin >> a >> b; cout << word(service->giveUp(a, b)) << "\n"; }
        else if (name == "show") { cin >> a; cout << service->show(a) << "\n"; }
        else { cin >> who; cout << service->owes(who) << "\n"; }
    }
}
