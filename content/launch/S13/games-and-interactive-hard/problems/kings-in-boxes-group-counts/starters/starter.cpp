#include <bits/stdc++.h>
using namespace std;

string hidden_;
int asked_ = 0;

int ask(const vector<int>& group) {
    if (++asked_ > 256) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    vector<char> seen(hidden_.size() + 1, 0);
    int kings = 0;
    for (int box : group) {
        if (!seen[box] && hidden_[box - 1] == '1') kings++;
        seen[box] = 1;
    }
    return kings;
}

// Return a string of n characters, 1 for a king. Call ask(list of box numbers) at most 256 times.
string findKings(int n) {
    // TODO: your code here
    return string(n, '0');
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n >> hidden_;
    cout << findKings(n) << '\n';
    return 0;
}
