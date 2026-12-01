#include <bits/stdc++.h>
using namespace std;

// Reverse in place: swap the two ends and walk inwards.
void reverseInPlace(vector<int>& a) {
    int left = 0, right = (int)a.size() - 1;
    while (left < right) {
        int t = a[left];
        a[left] = a[right];
        a[right] = t;
        left++;
        right--;
    }
}

void printAll(const vector<int>& a) {
    for (int i = 0; i < (int)a.size(); i++) cout << (i ? " " : "") << a[i];
    cout << '\n';
}

int main() {
    vector<int> odd = {1, 2, 3, 4, 5}, even = {10, 20, 30, 40};
    reverseInPlace(odd);
    reverseInPlace(even);
    printAll(odd);
    printAll(even);
    return 0;
}
