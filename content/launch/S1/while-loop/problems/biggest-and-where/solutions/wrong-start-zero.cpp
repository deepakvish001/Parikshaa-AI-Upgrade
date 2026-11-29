#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int best = 0;       // starts at 0: if every value is negative, nothing beats it
    int where = 0;
    int i = 1;
    while (i <= n) {
        int x;
        cin >> x;
        if (x > best) {
            best = x;
            where = i;
        }
        i++;
    }
    cout << best << " " << where << "\n";
    return 0;
}
