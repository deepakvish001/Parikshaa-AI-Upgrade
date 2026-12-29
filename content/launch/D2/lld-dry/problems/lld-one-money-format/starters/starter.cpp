#include <bits/stdc++.h>
using namespace std;

struct MoneyFormat {
    virtual ~MoneyFormat() = default;
    virtual string text(long long paise, long long parts) const = 0;
};

class RupeeFormat : public MoneyFormat {
public:
    string text(long long paise, long long parts) const override { return ""; } // TODO
};

class Labels {
    static string twoDigits(long long n) { return (n < 10 ? "0" : "") + to_string(n); }

public:
    // the four methods below do not use the format yet
    explicit Labels(shared_ptr<MoneyFormat> format) {}

    string shelf(long long paise) const { return "Rs " + to_string(paise / 100) + "." + to_string(paise % 100); }

    string pack(long long paise, long long pieces) const {
        long long total = paise * pieces;
        return "Rs " + to_string(total / 100) + "." + twoDigits(total % 100);
    }

    string each(long long paise, long long pieces) const {
        long long one = paise / pieces;
        return "Rs " + to_string(one / 100) + "." + twoDigits(one % 100);
    }

    string sale(long long paise, long long percent) const {
        long long left = paise - paise * percent / 100;
        return "Rs " + to_string((left + 50) / 100);
    }
};

// ---- The program around your classes. ----
class WholeRupees : public MoneyFormat {
public:
    string text(long long paise, long long parts) const override {
        long long rupee = 100 * parts;
        return to_string((paise + rupee - 1) / rupee) + "/-";
    }
};

int main() {
    int q;
    cin >> q;
    Labels labels(make_shared<RupeeFormat>());
    while (q--) {
        string what, name;
        long long a, b;
        cin >> what;
        if (what == "use") {
            cin >> name;
            if (name == "rupee") labels = Labels(make_shared<RupeeFormat>());
            else labels = Labels(make_shared<WholeRupees>());
            continue;
        }
        cin >> a;
        if (what != "shelf") cin >> b;
        cout << (what == "shelf"  ? labels.shelf(a)
                 : what == "pack" ? labels.pack(a, b)
                 : what == "each" ? labels.each(a, b)
                                  : labels.sale(a, b)) << "\n";
    }
}
