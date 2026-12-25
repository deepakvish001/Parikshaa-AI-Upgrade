#include <algorithm>
#include <iostream>
#include <set>
#include <utility>
#include <vector>
using namespace std;

struct Call {
    int train;
    int platform;
};

int removeRepeats(vector<Call>& calls) {
    auto last = unique(calls.begin(), calls.end(), [](const Call& a, const Call& b) {
        return a.train == b.train && a.platform == b.platform;
    });
    int removed = static_cast<int>(calls.end() - last);
    calls.erase(last, calls.end());
    return removed;
}

int main() {
    int n;
    cin >> n;
    vector<Call> calls(n);
    for (Call& c : calls) cin >> c.train >> c.platform;
    int removed = removeRepeats(calls);
    cout << removed << '\n' << calls.size() << '\n';
    for (const Call& c : calls) cout << c.train << ' ' << c.platform << '\n';
}
