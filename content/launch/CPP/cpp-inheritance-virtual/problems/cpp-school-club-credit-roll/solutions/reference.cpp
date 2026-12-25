#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Member {
public:
    virtual ~Member() = default;
    virtual string club() const { return "none"; }
    virtual int credits(int hours) const { return 0; }
};

class Sports : public Member {
public:
    string club() const override { return "sports"; }
    int credits(int hours) const override { return 3 * hours; }
};

class Music : public Member {
public:
    string club() const override { return "music"; }
    int credits(int hours) const override { return 2 * hours + (hours >= 4 ? 5 : 0); }
};

class Monitor : public Member {
public:
    string club() const override { return "monitor"; }
    int credits(int hours) const override { return hours > 0 ? 10 : 0; }
};

int main() {
    int n, q;
    cin >> n >> q;
    vector<Member*> all;
    for (int i = 0; i < n; i++) {
        int kind;
        cin >> kind;
        if (kind == 1)
            all.push_back(new Sports);
        else if (kind == 2)
            all.push_back(new Music);
        else
            all.push_back(new Monitor);
    }
    long long total = 0;
    while (q--) {
        int i, hours;
        cin >> i >> hours;
        const Member* m = all[i - 1];
        int c = m->credits(hours);
        cout << m->club() << ' ' << c << '\n';
        total += c;
    }
    cout << total << '\n';
    for (Member* m : all) delete m;
    return 0;
}
