#include <bits/stdc++.h>
using namespace std;

vector<int> a = {4, 1, 3, 2, 5};
int n = 5, k = 5;
vector<int> cur;
long long calls = 0;

string show(const vector<int>& v) {
    string s = "[";
    for (int j = 0; j < (int)v.size(); j++) s += (j ? ", " : "") + to_string(v[j]);
    return s + "]";
}

// Version 1: print every subsequence with sum k.
void printAll(int i, int sum) {
    calls++;
    if (i == n) {
        if (sum == k) cout << show(cur) << "\n";
        return;
    }
    cur.push_back(a[i]);
    printAll(i + 1, sum + a[i]);   // pick a[i]
    cur.pop_back();
    printAll(i + 1, sum);          // not pick a[i]
}

// Version 2: count them. No list needed; return the count and add.
int countWays(int i, int sum) {
    if (i == n) return sum == k ? 1 : 0;
    return countWays(i + 1, sum + a[i]) + countWays(i + 1, sum);
}

// Version 3: find one and stop. true means "found, stop everything".
bool findFirst(int i, int sum) {
    calls++;
    if (i == n) return sum == k;
    cur.push_back(a[i]);
    if (findFirst(i + 1, sum + a[i])) return true;  // found: keep cur as it is
    cur.pop_back();
    return findFirst(i + 1, sum);
}

int main() {
    cout << "all with sum " << k << ":\n";
    printAll(0, 0);
    long long allCalls = calls;
    cout << "count = " << countWays(0, 0) << "\n";
    calls = 0;
    cur.clear();
    if (findFirst(0, 0)) cout << "first = " << show(cur) << "\n";
    cout << "calls: all = " << allCalls << ", first = " << calls << "\n";
    return 0;
}
