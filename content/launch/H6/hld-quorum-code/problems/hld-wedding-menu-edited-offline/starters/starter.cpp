#include <bits/stdc++.h>
using namespace std;

// A dish, and how many edits of each phone this version knows of.
struct Version {
    string dish;
    vector<int> counts;
};

class Phone {
public:
    Phone(int me, int p) {
        // TODO: the versions this phone holds
    }

    void edit(const string& dish) {
    }

    void receive(const vector<Version>& versions) {
    }

    vector<Version> held() const {
        return {};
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
