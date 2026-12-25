#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Batter {
    string name;
    long long runs;
    long long balls;

public:
    Batter(string name, long long runs, long long balls) : name(name), runs(runs), balls(balls) {}
    void face(int r) {
        runs += r;
        balls++;
    }
    friend ostream& operator<<(ostream& out, const Batter& p) {
        long long k = p.balls ? p.runs * 100 / p.balls : 0;
        out << p.name << ' ' << p.runs << '(' << p.balls << ") sr=" << k;
        return out;
    }
    friend const Batter& faster(const Batter& a, const Batter& b) {
        long long da = a.balls ? a.balls : 1;
        long long db = b.balls ? b.balls : 1;
        return b.runs * 100 / db > a.runs * 100 / da ? b : a;
    }
};

int main() {
    int n, q;
    cin >> n >> q;
    vector<Batter> team;
    for (int i = 0; i < n; i++) {
        string name;
        long long runs, balls;
        cin >> name >> runs >> balls;
        team.push_back(Batter(name, runs, balls));
    }
    while (q--) {
        char c;
        int i, x;
        cin >> c >> i;
        if (c == 's') {
            cout << team[i - 1] << '\n';
            continue;
        }
        cin >> x;
        if (c == 'b') team[i - 1].face(x);
        else if (c == 'f') cout << faster(team[i - 1], team[x - 1]) << '\n';
        else cout << team[i - 1] << " vs " << team[x - 1] << '\n';
    }
    return 0;
}
