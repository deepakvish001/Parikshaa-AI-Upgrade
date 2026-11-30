#include <bits/stdc++.h>
using namespace std;

void reverseRange(vector<int>& a, int left, int right) {
    while (left < right) {
        swap(a[left], a[right]);
        left++;
        right--;
    }
}

// Wrong: reverses the whole line once and never uses k, so it is right only when
// k >= n (one block).
void reverseBlocks(vector<int>& a, int k) {
    reverseRange(a, 0, (int)a.size() - 1);
}

int main() {
    int n, k;
    cin >> n >> k;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];
    reverseBlocks(a, k);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
    return 0;
}
