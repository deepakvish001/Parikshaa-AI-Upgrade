#include <bits/stdc++.h>
using namespace std;

// low is the number L. ask(i) is true if the button of bed i is dead. Return {first, last}.
pair<int, int> findDead(int n, int low, const function<bool(int)>& ask) {
    // TODO: your code here
    return {1, 1};
}

int main() {
    int n, low, s, length;
    cin >> n >> low >> s >> length;
    int bits = 0;
    while ((1LL << bits) < low) bits++;
    long long limit = ((long long)n + low - 1) / low + 2 * bits, used = 0;
    function<bool(int)> ask = [&](int bed) {
        if (++used > limit) {
            cout << "Too many questions" << endl;
            exit(0);
        }
        return (((long long)bed - s) % n + n) % n < length;
    };
    // call your function and print
    return 0;
}
