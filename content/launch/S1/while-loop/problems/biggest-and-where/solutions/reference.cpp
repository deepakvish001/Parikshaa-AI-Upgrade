#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int best;
    cin >> best;                         // viz: first
    int where = 1;
    int i = 2;
    while (i <= n) {
        int x;
        cin >> x;
        if (x > best) {
            best = x;
            where = i;                   // viz: better
        }
        i++;                             // viz: next
    }
    cout << best << " " << where << "\n"; // viz: print
    return 0;
}
