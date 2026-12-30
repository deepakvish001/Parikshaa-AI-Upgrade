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

    string issue(int now, const string& request, const string& plate, int days) {
        // TODO: look at the store, then at most one write
        return "none";
    }

    string check(int now, const string& plate) {
        return "none";
    }

    string cancel(int now, const string& permit) {
        return "not valid";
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
