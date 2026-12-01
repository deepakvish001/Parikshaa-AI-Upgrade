#include <bits/stdc++.h>
using namespace std;

// Dry run: next greater element of 5 2 4 4 7 1 3, printing the stack after each step.
// The stack holds indices; we print them as index:value.
int main() {
    vector<int> a = {5, 2, 4, 4, 7, 1, 3};
    int n = a.size();
    vector<int> ans(n, -1), st;
    cout << "a = 5 2 4 4 7 1 3\n";
    for (int i = 0; i < n; i++) {
        cout << "i=" << i << " a=" << a[i] << ":";
        bool popped = false;
        while (!st.empty() && a[st.back()] < a[i]) {
            int j = st.back();
            st.pop_back();
            ans[j] = a[i];
            cout << (popped ? "," : "") << " pop " << j << ":" << a[j] << " (answer " << a[i] << ")";
            popped = true;
        }
        if (!popped && !st.empty()) cout << " top " << a[st.back()] << " is not smaller,";
        st.push_back(i);
        cout << (popped ? ";" : "") << " push -> stack";
        for (int j : st) cout << " " << j << ":" << a[j];
        cout << "\n";
    }
    cout << "left on the stack get -1:";
    for (int j : st) cout << " " << j << ":" << a[j];
    cout << "\n";
    cout << "next greater:";
    for (int x : ans) cout << " " << x;
    cout << "\n";
}
