#include <iostream>
#include <string>
#include <cstdlib>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int a, b;
    cin >> a >> b;                      // viz: read
    int da = abs(a) % 10;               // viz: da
    int db = abs(b) % 10;               // viz: db
    string answer;
    if (da == db) {                     // viz: check
        answer = "SAME";
    } else {
        answer = "DIFFERENT";
    }
    cout << answer << "\n";            // viz: print
    return 0;
}
