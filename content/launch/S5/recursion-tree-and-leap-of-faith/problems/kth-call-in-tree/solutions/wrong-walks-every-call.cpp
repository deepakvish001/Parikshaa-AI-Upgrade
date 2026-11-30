#include <bits/stdc++.h>
using namespace std;

// Wrong (too slow): it really makes the calls of walk(n) one by one and counts them until
// call number k. That is correct, but k can be about 8.4 * 10^17, and no computer makes
// that many calls in a second. It is fine only while k is small.
long long target, counter;
int answer;
bool found;

void walk(int n) {
    if (found) return;
    counter++;
    if (counter == target) {
        answer = n;
        found = true;
        return;
    }
    if (n >= 2) {
        walk(n - 1);
        walk(n - 2);
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n >> target;
        counter = 0;
        found = false;
        walk(n);
        cout << answer << '\n';
    }
    return 0;
}
