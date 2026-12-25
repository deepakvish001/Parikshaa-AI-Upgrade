#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int turnForward(vector<int>& duty, long long k) {
    long long n = duty.size();
    int pos = 0;
    for (long long i = 0; i < k; i++) {
        rotate(duty.begin(), duty.begin() + 1 % n, duty.end());
        pos = static_cast<int>((pos + n - 1) % n);
    }
    return pos;
}

int turnBack(vector<int>& duty, long long k) {
    long long n = duty.size();
    auto where = rotate(duty.begin(), duty.end() - k % n, duty.end());
    return static_cast<int>(where - duty.begin());
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<int> duty(n);
    for (int& d : duty) cin >> d;
    while (q--) {
        char way;
        long long k;
        cin >> way >> k;
        int pos = way == 'F' ? turnForward(duty, k) : turnBack(duty, k);
        cout << duty[0] << ' ' << pos << '\n';
    }
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << duty[i];
    cout << '\n';
}
