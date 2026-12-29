#include <bits/stdc++.h>
using namespace std;

struct MoneyFormat {
    virtual ~MoneyFormat() = default;
    virtual string text(long long paise, long long parts) const = 0;
};

class RupeeFormat : public MoneyFormat {
public:
    string text(long long paise, long long parts) const override {
        long long whole = (2 * paise + parts) / (2 * parts);
        long long rest = whole % 100;
        return "Rs " + to_string(whole / 100) + (rest < 10 ? ".0" : ".") + to_string(rest);
    }
};

class Labels {
    shared_ptr<MoneyFormat> format;

public:
    explicit Labels(shared_ptr<MoneyFormat> format) : format(move(format)) {}
    string shelf(long long paise) const { return format->text(paise, 1); }
    string pack(long long paise, long long pieces) const { return format->text(paise * pieces, 1); }
    string each(long long paise, long long pieces) const { return format->text(paise, pieces); }
    string sale(long long paise, long long percent) const { return format->text(paise * (100 - percent), 100); }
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
