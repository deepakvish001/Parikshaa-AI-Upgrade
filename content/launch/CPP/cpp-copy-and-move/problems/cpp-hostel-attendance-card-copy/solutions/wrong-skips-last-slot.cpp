#include <iostream>
#include <vector>
using namespace std;

class MealCard {
    int n;
    int* slots;
    int edits;

public:
    explicit MealCard(int n) : n(n), slots(new int[n]()), edits(0) {}
    MealCard(const MealCard& other) : n(other.n), slots(new int[other.n]()), edits(other.edits) {
        for (int k = 0; k + 1 < n; k++) slots[k] = other.slots[k];
    }
    MealCard& operator=(const MealCard&) = delete;
    ~MealCard() {
        delete[] slots;
    }
    void fill(int p, int v) {
        slots[p] = v;
    }
    void write(int p, int v) {
        slots[p] = v;
        edits++;
    }
    int at(int p) const {
        return slots[p];
    }
    int total() const {
        int sum = 0;
        for (int k = 0; k < n; k++) sum += slots[k];
        return sum;
    }
    int editCount() const {
        return edits;
    }
};

int main() {
    int n, q;
    cin >> n >> q;
    MealCard original(n);
    for (int k = 0; k < n; k++) {
        int v;
        cin >> v;
        original.fill(k, v);
    }
    vector<MealCard*> cards;
    cards.push_back(&original);
    for (int i = 1; i < 5; i++) cards.push_back(new MealCard(original));
    vector<bool> owned = {false, true, true, true, true};
    while (q--) {
        int kind, i;
        cin >> kind >> i;
        i--;
        if (kind == 1) {
            int p, v;
            cin >> p >> v;
            cards[i]->write(p - 1, v);
        } else if (kind == 2) {
            int j;
            cin >> j;
            j--;
            MealCard* fresh = new MealCard(*cards[i]);
            if (owned[j]) delete cards[j];
            cards[j] = fresh;
            owned[j] = true;
        } else {
            int p;
            cin >> p;
            cout << cards[i]->at(p - 1) << ' ' << cards[i]->total() << ' ' << cards[i]->editCount() << '\n';
        }
    }
    for (int i = 0; i < 5; i++) cout << cards[i]->total() << (i < 4 ? ' ' : '\n');
    for (int i = 0; i < 5; i++)
        if (owned[i]) delete cards[i];
    return 0;
}
