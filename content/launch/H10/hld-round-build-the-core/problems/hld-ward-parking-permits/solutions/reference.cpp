#include <bits/stdc++.h>
using namespace std;

struct StoreDown {};

struct TooManyReads {};

class Store {
    map<string, string> saved;

public:
    string trouble;
    int reads = 0;

    // The value under this key, or nullopt.
    optional<string> read(const string& key) {
        if (++reads > 4) throw TooManyReads();
        auto it = saved.find(key);
        if (it == saved.end()) return nullopt;
        return it->second;
    }

    void write(const map<string, string>& changes) {
        string now = trouble;
        trouble = "";
        if (now != "down")
            for (auto& [key, value] : changes) saved[key] = value;
        if (now != "") throw StoreDown();
    }
};

class PermitService {
    Store& store;

public:
    PermitService(Store& store) : store(store) {}

    // Under "last": the last number. "permit:P7": the day it is over. "plate:KA5": its newest permit.
    // "request:r1": permit, plate and days, with spaces between.

    string issue(int now, const string& request, const string& plate, int days) {
        string asked = " " + plate + " " + to_string(days);
        if (optional<string> before = store.read("request:" + request)) {
            string permit = before->substr(0, before->find(' '));
            return *before == permit + asked ? permit : "mismatch";
        }
        string held = check(now, plate);
        if (held != "none") return "already " + held;
        string number = to_string(stoi(store.read("last").value_or("0")) + 1);
        string permit = "P" + number;
        store.write({
            {"last", number},
            {"permit:" + permit, to_string(now + days)},
            {"plate:" + plate, permit},
            {"request:" + request, permit + asked},
        });
        return permit;
    }

    string check(int now, const string& plate) {
        optional<string> newest = store.read("plate:" + plate);
        return newest && valid(now, *newest) ? *newest : "none";
    }

    string cancel(int now, const string& permit) {
        if (!valid(now, permit)) return "not valid";
        store.write({{"permit:" + permit, to_string(now)}});
        return "cancelled";
    }

private:
    bool valid(int now, const string& permit) {
        optional<string> end = store.read("permit:" + permit);
        return end && now < stoi(*end);
    }
};

// ---- The program around your class: it plays the store and its failures. ----
int main() {
    int q;
    cin >> q;
    Store store;
    while (q-- > 0) {
        string kind, a, plate;
        int now, days;
        cin >> kind;
        if (kind == "down" || kind == "lost") {
            store.trouble = kind;
            continue;
        }
        cin >> now >> a;
        if (kind == "issue") cin >> plate >> days;
        store.reads = 0;
        PermitService service(store);
        try {
            string answer = kind == "issue" ? service.issue(now, a, plate, days) : kind == "check" ? service.check(now, a) : service.cancel(now, a);
            cout << answer << "\n";
        } catch (const StoreDown&) {
            cout << "no answer\n";
        } catch (const TooManyReads&) {
            cout << "too many reads\n";
            return 0;
        }
    }
}
