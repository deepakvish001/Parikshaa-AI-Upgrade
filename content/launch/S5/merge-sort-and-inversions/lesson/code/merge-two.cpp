#include <bits/stdc++.h>
using namespace std;

int comparisons = 0;

// Merge two sorted lists into one sorted list with two pointers.
vector<int> mergeTwo(const vector<int>& x, const vector<int>& y) {
    vector<int> out;
    out.reserve(x.size() + y.size());
    size_t i = 0, j = 0;
    while (i < x.size() && j < y.size()) {
        comparisons++;
        if (x[i] <= y[j]) out.push_back(x[i++]);   // tie: take from x first
        else out.push_back(y[j++]);
    }
    while (i < x.size()) out.push_back(x[i++]);    // copy what is left
    while (j < y.size()) out.push_back(y[j++]);
    return out;
}

int main() {
    vector<int> x = {1, 4, 4, 9, 12};
    vector<int> y = {2, 4, 6};
    vector<int> m = mergeTwo(x, y);
    for (size_t k = 0; k < m.size(); k++) cout << m[k] << (k + 1 < m.size() ? " " : "\n");
    cout << "comparisons = " << comparisons << "\n";
    return 0;
}
