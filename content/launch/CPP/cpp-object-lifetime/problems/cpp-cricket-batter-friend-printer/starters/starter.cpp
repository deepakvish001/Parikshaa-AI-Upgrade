#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Write the class Batter and its two friends here: operator<< and faster.
class Batter {
public:
    Batter(string name, long long runs, long long balls) {}
    void face(int r) {}
    friend ostream& operator<<(ostream& out, const Batter& p) { return out; }
    friend const Batter& faster(const Batter& a, const Batter& b) { return a; }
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
