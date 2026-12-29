#include <bits/stdc++.h>
using namespace std;

class Shelf {
    vector<int> plates;

public:
    void add(int plate) { plates.push_back(plate); }
    void insertAt(int index, int plate) { plates.insert(plates.begin() + index, plate); }
    int removeAt(int index) {
        int plate = plates[index];
        plates.erase(plates.begin() + index);
        return plate;
    }
    int get(int index) const { return plates[index]; }
    int size() const { return (int)plates.size(); }
};

class PlateStack {
    Shelf shelf;
    int limit;
    int everPushed = 0;

public:
    explicit PlateStack(int limit) : limit(limit) {}
    bool push(int plate) {
        if (room() == 0) return false;
        shelf.add(plate);
        everPushed++;
        return true;
    }
    bool pushAll(const vector<int>& plates) {
        if ((int)plates.size() > room()) return false;
        for (int plate : plates) push(plate);
        return true;
    }
    int pop() { return size() == 0 ? 0 : shelf.removeAt(size() - 1); }
    int top() const { return size() == 0 ? 0 : shelf.get(size() - 1); }
    int size() const { return shelf.size(); }
    int room() const { return limit - size(); }
    int pushed() const { return everPushed; }
    vector<int> fromTop() const {
        vector<int> all;
        for (int i = size() - 1; i >= 0; i--) all.push_back(shelf.get(i));
        return all;
    }
    bool moveTo(PlateStack& other, int count) {
        if (count > size() || count > other.room()) return false;
        while (count--) other.push(pop());
        return true;
    }
};

// ---- The program around your classes. ----
template <class Thing>
string sneak(Thing& thing, int plate) {
    if constexpr (is_convertible_v<Thing*, Shelf*>) {
        static_cast<Shelf&>(thing).insertAt(0, plate);
        return "got in";
    }
    return is_convertible_v<Thing*, vector<int>*> ? "got in" : "closed";
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<PlateStack>> piles;
    while (q--) {
        string word, name, to;
        int n = 0;
        cin >> word >> name;
        if (word == "new") {
            cin >> n;
            piles[name] = make_shared<PlateStack>(n);
            continue;
        }
        PlateStack& pile = *piles[name];
        if (word == "push") { cin >> n; cout << (pile.push(n) ? "yes" : "no"); }
        else if (word == "many") {
            cin >> n;
            vector<int> plates(n);
            for (int& plate : plates) cin >> plate;
            cout << (pile.pushAll(plates) ? "yes" : "no");
        }
        else if (word == "move") { cin >> to >> n; cout << (pile.moveTo(*piles[to], n) ? "yes" : "no"); }
        else if (word == "show") {
            string text;
            for (int plate : pile.fromTop()) text += (text.empty() ? "" : " ") + to_string(plate);
            cout << (text.empty() ? "-" : text);
        }
        else if (word == "sneak") { cin >> n; cout << sneak(pile, n); }
        else if (word == "pop") cout << pile.pop();
        else if (word == "top") cout << pile.top();
        else if (word == "size") cout << pile.size();
        else if (word == "room") cout << pile.room();
        else cout << pile.pushed();
        cout << "\n";
    }
}
