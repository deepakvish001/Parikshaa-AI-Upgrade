#include <bits/stdc++.h>
using namespace std;

// Checklist: free at time 0; when free, take the waiting parcel that arrived earliest, belt 1
// first on a tie; if nothing has arrived, stay idle until the next arrival; packing takes s.
// Each belt is in arrival order, so the next parcel is always the earlier of the 2 fronts: a
// merge with 2 pointers. Times reach about 10^17, so every time is a long long.
string out;
int n1, n2;
vector<long long> arr1, size1, arr2, size2;

// Is the next parcel belt 1's front? Ties go to belt 1.
bool belt1Next(int i, int j) {
    if (i == n1) return false;
    return j == n2 || arr1[i] <= arr2[j];
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    cin >> n1 >> n2;
    arr1.resize(n1); size1.resize(n1); arr2.resize(n2); size2.resize(n2);
    long long t = 0;
    for (int i = 0; i < n1; i++) { long long d; cin >> d >> size1[i]; t += d; arr1[i] = t; }
    t = 0;
    for (int j = 0; j < n2; j++) { long long d; cin >> d >> size2[j]; t += d; arr2[j] = t; }
    vector<long long> fin1(n1), fin2(n2);
    int i = 0, j = 0;
    long long cur = 0, longest = 0;
    while (i < n1 || j < n2) {
        int belt = belt1Next(i, j) ? 1 : 2;
        long long arrive = belt == 1 ? arr1[i] : arr2[j];
        long long size = belt == 1 ? size1[i] : size2[j];
        long long start = max(cur, arrive);
        long long idle = start - cur;
        longest = max(longest, idle);
        cur = start + size;                                          // viz: pack
        if (belt == 1) fin1[i++] = cur;
        else fin2[j++] = cur;
    }
    for (long long f : fin1) { out += to_string(f); out += '\n'; }
    for (long long f : fin2) { out += to_string(f); out += '\n'; }
    out += to_string(longest);                                       // viz: done
    out += '\n';
    cout << out;
    return 0;
}
