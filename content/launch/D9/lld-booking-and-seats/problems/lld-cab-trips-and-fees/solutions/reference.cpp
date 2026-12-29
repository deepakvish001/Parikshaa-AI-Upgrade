#include <bits/stdc++.h>
using namespace std;

struct MatchRule {
    virtual ~MatchRule() = default;
    virtual long long score(long long distance, long long trips) const = 0;
};

struct Cab {
    string name;
    int x, y, trips = 0;
    bool free = true;
    Cab(string name, int x, int y) : name(move(name)), x(x), y(y) {}
    void standAt(int nx, int ny) { x = nx; y = ny; }
};

struct Trip {
    string rider;
    int x, y, since = 0;
    string state = "coming";
    shared_ptr<Cab> cab;
    set<shared_ptr<Cab>> gaveUp;
    Trip(string rider, int x, int y) : rider(move(rider)), x(x), y(y) {}
    int distance(int px, int py) const { return abs(x - px) + abs(y - py); }
    bool isOver() const { return state == "finished" || state == "cancelled"; }
    void take(shared_ptr<Cab> next, int now) {
        cab = move(next);
        cab->free = false;
        since = now;
        state = "coming";
    }
    void end(const string& last) {
        state = last;
        cab->free = true;
    }
    long long cancelFee(int now) const {
        if (state == "waiting") return 50;
        return now - since > 120 ? 30 : 0;
    }
};

class CabService {
    shared_ptr<MatchRule> rule;
    vector<shared_ptr<Cab>> cabs;
    vector<shared_ptr<Trip>> trips;
    map<string, long long> owed;

    shared_ptr<Trip> in(int number, const set<string>& states) const {
        if (number > (int)trips.size() || !states.count(trips[number - 1]->state)) return nullptr;
        return trips[number - 1];
    }
    bool findCab(Trip& trip, int now) const {
        shared_ptr<Cab> best;
        long long low = 0;
        for (const auto& cab : cabs) {
            if (!cab->free || trip.gaveUp.count(cab)) continue;
            long long score = rule->score(trip.distance(cab->x, cab->y), cab->trips);
            if (!best || score < low) {
                best = cab;
                low = score;
            }
        }
        if (!best) return false;
        trip.take(best, now);
        return true;
    }

public:
    explicit CabService(shared_ptr<MatchRule> rule) : rule(move(rule)) {}
    bool addCab(const string& name, int x, int y) {
        for (const auto& cab : cabs) if (cab->name == name) return false;
        cabs.push_back(make_shared<Cab>(name, x, y));
        return true;
    }
    int request(const string& rider, int x, int y, int now) {
        for (const auto& t : trips) if (t->rider == rider && !t->isOver()) return 0;
        auto trip = make_shared<Trip>(rider, x, y);
        if (!findCab(*trip, now)) return 0;
        trips.push_back(trip);
        return trips.size();
    }
    bool arrive(int number) {
        auto trip = in(number, {"coming"});
        if (!trip) return false;
        trip->state = "waiting";
        trip->cab->standAt(trip->x, trip->y);
        return true;
    }
    bool start(int number) {
        auto trip = in(number, {"waiting"});
        if (!trip) return false;
        trip->state = "riding";
        return true;
    }
    long long finish(int number, int x, int y) {
        auto trip = in(number, {"riding"});
        if (!trip) return -1;
        trip->end("finished");
        trip->cab->standAt(x, y);
        trip->cab->trips++;
        long long fees = owes(trip->rider);
        owed.erase(trip->rider);
        return 40 + 12LL * trip->distance(x, y) + fees;
    }
    long long cancel(int number, int now) {
        auto trip = in(number, {"coming", "waiting"});
        if (!trip) return -1;
        long long fee = trip->cancelFee(now);
        trip->end("cancelled");
        owed[trip->rider] += fee;
        return fee;
    }
    bool giveUp(int number, int now) {
        auto trip = in(number, {"coming", "waiting"});
        if (!trip) return false;
        trip->end("cancelled");
        trip->gaveUp.insert(trip->cab);
        findCab(*trip, now);
        return true;
    }
    string show(int number) const {
        if (number > (int)trips.size()) return "unknown";
        return trips[number - 1]->state + " " + trips[number - 1]->cab->name;
    }
    long long owes(const string& rider) const {
        auto it = owed.find(rider);
        return it == owed.end() ? 0 : it->second;
    }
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
