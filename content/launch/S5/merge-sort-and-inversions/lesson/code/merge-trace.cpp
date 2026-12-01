#include <bits/stdc++.h>
using namespace std;

int main() {
    vector<int> L = {3, 7, 9}, R = {1, 4, 8};   // two sorted halves
    vector<int> out;
    size_t i = 0, j = 0;
    long long inv = 0;
    while (i < L.size() && j < R.size()) {
        if (L[i] <= R[j]) {
            cout << "take " << L[i] << " from left, inv = " << inv << "\n";
            out.push_back(L[i++]);
        } else {
            inv += L.size() - i;                     // every item left in L is bigger
            cout << "take " << R[j] << " from right, +" << L.size() - i << ", inv = " << inv << "\n";
            out.push_back(R[j++]);
        }
    }
    while (i < L.size()) { cout << "copy " << L[i] << " from left\n"; out.push_back(L[i++]); }
    while (j < R.size()) { cout << "copy " << R[j] << " from right\n"; out.push_back(R[j++]); }
    cout << "merged:";
    for (int v : out) cout << " " << v;
    cout << ", inversions = " << inv << "\n";
    return 0;
}
