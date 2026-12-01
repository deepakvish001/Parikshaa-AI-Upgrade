#include <iostream>
#include <string>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long a, k;
    cin >> a >> k;                      // viz: read
    long long left = a % k;             // viz: left
    string answer;
    if (left == 0) {                    // viz: check
        answer = "YES";
    } else {
        answer = "NO";
    }
    cout << answer << "\n";            // viz: print
    return 0;
}
