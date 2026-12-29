#include <bits/stdc++.h>
using namespace std;

struct Desk {
    virtual ~Desk() = default;
    virtual int nextNumber() = 0;
};

class Parcel {
public:
    Parcel(Desk& desk, int weight) {} // TODO
    virtual ~Parcel() = default;
    int number() const { return 0; }
    virtual int charge() const { return 0; }
};

class FragileParcel : public Parcel {
public:
    FragileParcel(Desk& desk, int weight, int layers) : Parcel(desk, weight) {}
    int charge() const override { return 0; }
};

class ColdParcel : public Parcel {
public:
    ColdParcel(Desk& desk, int weight, int hours) : Parcel(desk, weight) {}
    int charge() const override { return 0; }
};

// ---- The program around your classes. ----
struct CountingDesk : Desk {
    int given = 0;
    int nextNumber() override { return ++given; }
};

class GiftParcel : public FragileParcel {
public:
    GiftParcel(Desk& desk, int weight, int layers, int ribbon) : FragileParcel(desk, weight, layers) {
        if (ribbon < 1 || ribbon > 9) throw invalid_argument("ribbon");
    }

    int charge() const override { return FragileParcel::charge() + 10; }
};

int main() {
    int q;
    cin >> q;
    CountingDesk desk;
    while (q--) {
        string word;
        int a = 0, b = 0, c = 0;
        cin >> word;
        if (word == "given") {
            cout << desk.given << "\n";
            continue;
        }
        cin >> a;
        if (word != "plain") cin >> b;
        if (word == "gift") cin >> c;
        try {
            unique_ptr<Parcel> parcel;
            if (word == "plain") parcel = make_unique<Parcel>(desk, a);
            else if (word == "fragile") parcel = make_unique<FragileParcel>(desk, a, b);
            else if (word == "cold") parcel = make_unique<ColdParcel>(desk, a, b);
            else parcel = make_unique<GiftParcel>(desk, a, b, c);
            cout << parcel->number() << " " << parcel->charge() << "\n";
        } catch (const invalid_argument& error) {
            cout << "refused " << error.what() << "\n";
        }
    }
}
