#include <bits/stdc++.h>
using namespace std;

string show(const vector<int>& a) {
    string s;
    for (size_t k = 0; k < a.size(); k++) s += (k ? " " : "") + to_string(a[k]);
    return s;
}

int main() {
    vector<int> a = {7, 2, 9, 4, 3, 8, 5};
    int lo = 0, hi = (int)a.size() - 1;
    int pivot = a[hi];
    int i = lo;                                   // a[lo..i-1] < pivot, a[i..j-1] >= pivot
    cout << "pivot = " << pivot << ", i = " << i << "\n";
    for (int j = lo; j < hi; j++) {
        if (a[j] < pivot) {
            swap(a[i], a[j]);
            cout << "j = " << j << ": " << a[i] << " < " << pivot << ", swap a[" << i << "] and a[" << j
                 << "] -> " << show(a) << ", i = " << i + 1 << "\n";
            i++;
        } else {
            cout << "j = " << j << ": " << a[j] << " >= " << pivot << ", skip\n";
        }
    }
    swap(a[i], a[hi]);
    cout << "place pivot: swap a[" << i << "] and a[" << hi << "] -> " << show(a) << "\n";
    cout << "pivot " << pivot << " is at index " << i << "\n";
    return 0;
}
