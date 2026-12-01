#include <bits/stdc++.h>
using namespace std;

// Our own random numbers, so the C++ and Java programs see the same arrays.
unsigned long long seed = 2024;
int nextRand(int m) {
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

long long slowSteps = 0;

// O(n^2): for each i, walk to the right until a bigger value appears.
vector<int> slowNext(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            slowSteps++;
            if (a[j] > a[i]) { ans[i] = a[j]; break; }
        }
    }
    return ans;
}

long long pushes = 0, pops = 0;

// O(n): indices wait on the stack until a bigger value arrives.
// From bottom to top, the values on the stack never go up.
vector<int> stackNext(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    vector<int> st;  // indices, not values
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] < a[i]) {
            ans[st.back()] = a[i];  // a[i] is the first bigger value for that index
            st.pop_back();
            pops++;
        }
        st.push_back(i);
        pushes++;
    }
    return ans;  // indices still on the stack keep -1
}

void print(const string& name, const vector<int>& v) {
    cout << name;
    for (int x : v) cout << " " << x;
    cout << "\n";
}

int main() {
    vector<int> a = {3, 8, 2, 6, 6, 9};
    print("a:         ", a);
    print("slow next: ", slowNext(a));
    print("stack next:", stackNext(a));

    bool same = true;
    for (int t = 0; t < 20; t++) {
        vector<int> r(2000);
        for (int& x : r) x = nextRand(100);
        if (slowNext(r) != stackNext(r)) same = false;
    }
    cout << "20 random arrays of 2000 values: " << (same ? "all answers equal" : "MISMATCH") << "\n";

    // The worst case for the double loop: values that only go down.
    vector<int> down(10000);
    for (int i = 0; i < 10000; i++) down[i] = 10000 - i;
    slowSteps = 0; pushes = 0; pops = 0;
    slowNext(down);
    stackNext(down);
    cout << "falling array, n = 10000: slow steps = " << slowSteps
         << ", stack pushes = " << pushes << ", pops = " << pops << "\n";

    int n = 1000000;
    vector<int> big(n);
    for (int& x : big) x = nextRand(1000);
    pushes = 0; pops = 0;
    stackNext(big);
    cout << "random array, n = " << n << ": pushes = " << pushes << ", pops = " << pops
         << ", pushes + pops <= 2n: " << (pushes + pops <= 2LL * n ? "yes" : "no") << "\n";
}
