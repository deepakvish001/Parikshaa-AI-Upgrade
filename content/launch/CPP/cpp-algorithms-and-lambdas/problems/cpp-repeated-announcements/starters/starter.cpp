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

// Write removeRepeats here.
int removeRepeats(vector<Call>& calls) {
    return 0;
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
