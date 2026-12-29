#include <bits/stdc++.h>
using namespace std;

struct Desk {
    virtual ~Desk() = default;
    virtual int nextNumber() = 0;
};

class Parcel {
    int weight, taken;

public:
    Parcel(Desk& desk, int weight) : weight(weight) {
        if (weight < 1 || weight > 30) throw invalid_argument("weight");
        taken = desk.nextNumber();
    }
    virtual ~Parcel() = default;
    int number() const { return taken; }
    virtual int charge() const { return 40 * weight; }
};

class FragileParcel : public Parcel {
    int layers;

public:
    FragileParcel(Desk& desk, int weight, int layers) : Parcel(desk, weight), layers(layers) {
        if (layers < 2) throw invalid_argument("layers");
    }
    int charge() const override { return Parcel::charge() + 15 * layers; }
};

class ColdParcel : public Parcel {
    int hours;

public:
    ColdParcel(Desk& desk, int weight, int hours) : Parcel(desk, weight), hours(hours) {
        if (hours < 1 || hours > 48) throw invalid_argument("hours");
    }
    int charge() const override { return Parcel::charge() + 5 * hours; }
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
