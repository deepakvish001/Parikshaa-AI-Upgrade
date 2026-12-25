#include <iostream>
#include <type_traits>
#include <vector>
using namespace std;

int openParcels = 0;
long long coverTotal = 0;

class Parcel {
protected:
    int id;

public:
    Parcel(int id) : id(id) { openParcels++; }
    virtual ~Parcel() {
        openParcels--;
        cout << "close " << id << '\n';
    }
};

class Insured : public Parcel {
    int value;

public:
    Insured(int id, int value) : Parcel(id), value(value) { coverTotal += value; }
    ~Insured() override {
        coverTotal -= value;
        cout << "release " << id << ' ' << value << '\n';
        cout << "close " << id << '\n';
    }
};

int main() {
    static_assert(has_virtual_destructor<Parcel>::value, "Parcel needs a virtual destructor");
    int q;
    cin >> q;
    vector<Parcel*> shelf;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int id;
            cin >> id;
            shelf.push_back(new Parcel(id));
        } else if (kind == 2) {
            int id, value;
            cin >> id >> value;
            shelf.push_back(new Insured(id, value));
        } else {
            int k;
            cin >> k;
            if (k >= 1 && k <= (int)shelf.size()) {
                delete shelf[k - 1];
                shelf.erase(shelf.begin() + (k - 1));
            } else {
                cout << "no parcel\n";
            }
        }
        cout << "open " << openParcels << " cover " << coverTotal << '\n';
    }
    for (Parcel* p : shelf) delete p;
    cout << "open " << openParcels << " cover " << coverTotal << '\n';
}
