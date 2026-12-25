#include <bits/stdc++.h>
using namespace std;

struct Token {
    int owner;
    long long priority;
    int stamp, born;
};

class Desk {
    public:
        string run(const string& kind, long long a, long long b, long long c, int stamp) {
            // TODO: your code here
            return "";
        }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Desk desk;
    for (int i = 1; i <= q; i++) {
        string kind;
        long long a = 0, b = 0, c = 0;
        cin >> kind;
        if (kind == "ADD") cin >> a >> b >> c;
        else if (kind == "BOOST") cin >> a >> b;
        else if (kind != "SERVE") cin >> a;
        cout << desk.run(kind, a, b, c, i) << '\n';
    }
    return 0;
}
