#include <bits/stdc++.h>
using namespace std;

// A dish, and how many edits of each phone this version knows of.
struct Version {
    string dish;
    vector<int> counts;
};

class Phone {
    int me, p;
    vector<Version> versions;

    // b knows of every edit that a knows of: a is older than b, or the same version.
    static bool covered(const Version& a, const Version& b) {
        for (size_t i = 0; i < a.counts.size(); i++)
            if (a.counts[i] > b.counts[i]) return false;
        return true;
    }

public:
    Phone(int me, int p) : me(me), p(p) {}

    void edit(const string& dish) {
        Version next{dish, vector<int>(p, 0)};
        for (const Version& known : versions)
            for (int i = 0; i < p; i++) next.counts[i] = max(next.counts[i], known.counts[i]);
        next.counts[me]++;
        versions = {next};
    }

    void receive(const vector<Version>& received) {
        for (const Version& version : received) {
            if (any_of(versions.begin(), versions.end(), [&](const Version& mine) { return covered(version, mine); })) continue;
            versions.erase(remove_if(versions.begin(), versions.end(), [&](const Version& mine) { return covered(mine, version); }), versions.end());
            versions.push_back(version);
        }
    }

    vector<Version> held() const {
        return versions;
    }
};

// ---- The program around your class. ----
int main() {
    int q, p;
    cin >> q >> p;
    vector<Phone> phones;
    for (int i = 0; i < p; i++) phones.emplace_back(i, p);
    map<string, vector<Version>> messages;
    for (int line = 1; line < q; line++) {
        string kind, word;
        int i;
        cin >> kind >> i >> word;
        if (kind == "send") {
            messages[word] = phones[i].held();
            continue;
        }
        if (kind == "edit") phones[i].edit(word);
        else phones[i].receive(messages[word]);
        vector<Version> rows = phones[i].held();
        sort(rows.begin(), rows.end(), [](const Version& a, const Version& b) { return tie(a.counts, a.dish) < tie(b.counts, b.dish); });
        cout << i << " " << (rows.empty() ? "nothing" : "");
        for (size_t k = 0; k < rows.size(); k++) {
            cout << (k > 0 ? " | " : "") << rows[k].dish;
            for (size_t j = 0; j < rows[k].counts.size(); j++) cout << (j > 0 ? "," : " ") << rows[k].counts[j];
        }
        cout << "\n";
    }
}
