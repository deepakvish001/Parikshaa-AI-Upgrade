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
    int removed = 0;
    for (size_t i = 1; i < calls.size();) {
        if (calls[i].train == calls[i - 1].train && calls[i].platform == calls[i - 1].platform) {
            calls.erase(calls.begin() + i);
            removed++;
        } else {
            i++;
        }
    }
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
