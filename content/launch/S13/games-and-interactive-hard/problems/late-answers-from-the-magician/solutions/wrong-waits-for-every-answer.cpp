#include <bits/stdc++.h>
using namespace std;

int limit_, late_;
long long fixed_, lowEnd = 1, highEnd;
vector<long long> asked, levels;

// about how many more questions you need if x is in low..high
int trouble(long long low, long long high) {
    int level = 0, lost = 0;
    while (levels[level] < high - low + 1) level++;
    while (lost < late_) {
        long long m = asked[asked.size() - late_ + lost];
        if (low <= m && m < high) break;
        lost++;
    }
    return level + lost;
}

int ask(long long m) {
    if ((int)asked.size() == limit_) {
        cout << "Too many questions\n";
        cout.flush();
        exit(0);
    }
    asked.push_back(m);
    int k = asked.size();
    if (k <= late_) return -1;
    long long old = asked[k - 1 - late_];
    bool yes;
    if (fixed_ > 0) yes = fixed_ <= old;
    else if (old < lowEnd || old >= highEnd) yes = old >= highEnd;
    else {
        int a = trouble(lowEnd, old), b = trouble(old + 1, highEnd);
        yes = a > b || (a == b && old - lowEnd + 1 >= highEnd - old);
    }
    if (yes) highEnd = min(highEnd, old);
    else lowEnd = max(lowEnd, old + 1);
    return yes ? 1 : 0;
}

// Return x. Call ask(m) at most q times; it answers the question asked d calls earlier.
long long findNumber(long long n, int d, int q) {
    long long from = 1, to = n;
    while (from < to) {
        long long middle = from + (to - from) / 2;
        int reply = ask(middle);
        for (int i = 0; i < d; i++) reply = ask(n);
        if (reply == 1) to = middle;
        else from = middle + 1;
    }
    if (from == to) return from;
    vector<long long> f(d + 1, 1);
    while (f.back() < n) f.push_back(f.back() + f[f.size() - 1 - d]);
    int left = f.size() - 1;
    long long low = 1;
    while (left > d) {
        vector<long long> starts;
        long long top = low;
        int calls = 0;
        while (calls < left) {
            int now = left - calls;
            starts.push_back(top);
            long long m = n;
            if (now > d) {
                m = min(n, top + f[now - d - 1] - 1);
                top += f[now - d - 1];
            }
            int reply = ask(m);
            calls++;  // viz: ask
            if (calls > d && reply == 1) {
                top = starts[calls - 1 - d];
                break;
            }
        }
        low = top;
        left -= calls;
    }
    return low;
}

int main() {
    long long n;
    cin >> n >> late_ >> limit_ >> fixed_;
    highEnd = n;
    levels.assign(late_ + 1, 1);
    while (levels.back() < n) levels.push_back(levels.back() + levels[levels.size() - 1 - late_]);
    long long answer = findNumber(n, late_, limit_);
    cout << answer << '\n' << asked.size() << '\n';
    for (size_t i = 0; i < asked.size(); i++) cout << (i ? " " : "") << asked[i];
    cout << '\n';
    return 0;
}
