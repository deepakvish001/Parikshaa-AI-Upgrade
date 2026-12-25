#include <bits/stdc++.h>
using namespace std;

int limit_, secret_, style_;
bool lied = false;
vector<int> state_;  // for each number: 0 fits without a false no, 1 needs one false no, 2 is out
vector<vector<int>> asked;

// Is Nani's number on this list?
bool ask(const vector<int>& numbers) {
    if ((int)asked.size() == limit_) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    asked.push_back(numbers);
    int n = state_.size() - 1;
    vector<char> read(n + 1, 0);
    for (int v : numbers) read[v] = 1;
    bool yes;
    if (secret_ > 0) {
        yes = read[secret_];
        if (yes && style_ > 0 && (int)asked.size() >= style_ && !lied) {
            yes = false;
            lied = true;
        }
    } else {
        // she keeps the side that looks harder for you
        int weight = style_ > 0 ? style_ : limit_ - (int)asked.size() + 1, balance = 0;
        for (int v = 1; v <= n; v++) {
            if (state_[v] == 0) balance += read[v] ? weight - 1 : -weight;
            if (state_[v] == 1) balance += read[v] ? 1 : -1;
        }
        yes = balance > 0;
    }
    for (int v = 1; v <= n; v++) {
        if (yes && !read[v]) state_[v] = 2;
        if (!yes && read[v]) state_[v] = min(2, state_[v] + 1);
    }
    return yes;
}

// Return the number. Call ask(numbers) at most q times.
int findNumber(int n, int q) {
    // TODO: your code here
    return 0;
}

int main() {
    int n;
    cin >> n >> limit_ >> secret_ >> style_;
    state_.assign(n + 1, 0);
    int answer = findNumber(n, limit_);
    cout << answer << '\n' << asked.size() << '\n';
    for (auto& numbers : asked) {
        cout << numbers.size();
        for (int v : numbers) cout << ' ' << v;
        cout << '\n';
    }
    return 0;
}
