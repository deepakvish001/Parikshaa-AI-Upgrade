#include <cctype>
#include <functional>
#include <iostream>
#include <string>
#include <unordered_map>
#include <unordered_set>
using namespace std;

struct Address {
    string street;
    int house;
};

string lowered(const string& s) {
    string t = s;
    for (char& c : t) c = tolower((unsigned char)c);
    return t;
}

struct AddressHash {
    size_t operator()(const Address& a) const {
        size_t h = hash<string>()(lowered(a.street));
        return h * 1000003u + hash<int>()(a.house);
    }
};

struct AddressEq {
    bool operator()(const Address& a, const Address& b) const {
        return a.house == b.house && lowered(a.street) == lowered(b.street);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    unordered_map<Address, int, AddressHash, AddressEq> waiting;
    unordered_set<Address, AddressHash, AddressEq> delivered;
    while (q--) {
        int kind;
        Address a;
        cin >> kind >> a.street >> a.house;
        if (kind == 1) {
            cout << ++waiting[a] << '\n';
        } else {
            auto it = waiting.find(a);
            int letters = it == waiting.end() ? 0 : it->second;
            cout << letters << '\n';
            if (kind == 3 && letters > 0) {
                delivered.insert(a);
                waiting.erase(it);
            }
        }
    }
    cout << waiting.size() << ' ' << delivered.size() << '\n';
    return 0;
}
