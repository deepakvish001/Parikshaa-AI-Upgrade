#include <iostream>
#include <iterator>
#include <list>
#include <vector>
using namespace std;

struct Cow {
    int tag;
    int weight;
    bool bell;
    Cow(int t, int w, bool b) : tag(t), weight(w), bell(b) {}
    Cow(const Cow&) = delete;
    Cow& operator=(const Cow&) = delete;
};

list<Cow>::iterator addCow(list<Cow>& herd, int tag, int weight, bool bell) {
    herd.emplace_back(tag, weight, bell);
    return prev(herd.end());
}

int sellLight(list<Cow>& herd, int limit) {
    int before = herd.size();
    bool again = true;
    while (again) {
        again = false;
        for (auto it = herd.begin(); it != herd.end(); ++it) {
            if (!it->bell && it->weight < limit) {
                herd.erase(it);
                again = true;
                break;
            }
        }
    }
    return before - (int)herd.size();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    list<Cow> herd;
    vector<list<Cow>::iterator> favourites;
    int tags = 0;
    auto arrive = [&]() {
        int weight, bell;
        cin >> weight >> bell;
        auto it = addCow(herd, ++tags, weight, bell == 1);
        if (bell == 1) favourites.push_back(it);
    };
    for (int i = 0; i < n; i++) arrive();
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            arrive();
        } else if (kind == 2) {
            int limit;
            cin >> limit;
            cout << sellLight(herd, limit) << '\n';
        } else if (kind == 3) {
            int k, d;
            cin >> k >> d;
            if (k > (int)favourites.size()) {
                cout << -1 << '\n';
            } else {
                favourites[k - 1]->weight += d;
                cout << favourites[k - 1]->weight << '\n';
            }
        } else if (herd.empty()) {
            cout << "0 -1 -1\n";
        } else {
            cout << herd.size() << ' ' << herd.front().tag << ' ' << herd.back().tag << '\n';
        }
    }
    if (herd.empty()) cout << '-';
    bool first = true;
    for (const Cow& c : herd) {
        cout << (first ? "" : " ") << c.tag;
        first = false;
    }
    cout << '\n';
    return 0;
}
