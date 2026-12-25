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
    int low = 1, high = n;
    while (low < high) {
        int middle = (low + high) / 2;
        vector<int> half;
        for (int v = low; v <= middle; v++) half.push_back(v);
        if (ask(half) || ask(half)) high = middle;
        else low = middle + 1;
    }
    if (low == high) return low;
    vector<vector<int>> room(q + 1, vector<int>(n + 1, -1)), pick(q + 1, vector<int>(n + 1, 0));
    room[0][0] = 1;
    room[0][1] = 0;
    for (int r = 1; r <= q; r++) {
        const vector<int>& before = room[r - 1];
        for (int a = 0; a <= n; a++) {
            for (int x = 0; x <= a; x++) {
                if (before[x] < 0 || before[a - x] < x) continue;
                int now = before[x] + before[a - x] - x;
                if (now > room[r][a]) {
                    room[r][a] = now;
                    pick[r][a] = x;
                }
            }
        }
    }
    vector<int> fresh, used;
    for (int v = 1; v <= n; v++) fresh.push_back(v);
    int left = q;
    while (fresh.size() + used.size() > 1) {
        int x = pick[left][fresh.size()];
        left--;
        int y = min((int)used.size(), room[left][x]);
        vector<int> numbers(fresh.begin(), fresh.begin() + x);
        numbers.insert(numbers.end(), used.begin(), used.begin() + y);
        bool yes = ask(numbers);  // viz: ask
        if (yes) {
            fresh.resize(x);
            used.resize(y);
        } else {
            used.erase(used.begin(), used.begin() + y);
            used.insert(used.end(), fresh.begin(), fresh.begin() + x);
            fresh.erase(fresh.begin(), fresh.begin() + x);
        }
    }
    return fresh.empty() ? used[0] : fresh[0];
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
