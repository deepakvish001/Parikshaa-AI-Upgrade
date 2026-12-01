#include <bits/stdc++.h>
using namespace std;

unsigned long long seed = 4242;
int nextRand(int m) {
    seed = seed * 6364136223846793005ULL + 1442695040888963407ULL;
    return (int)((seed >> 33) % m);
}

// The same next-greater pass written twice: with the library stack,
// and with a plain array plus a top counter. Both store indices.
long long withLibrary(const vector<int>& a) {
    stack<int> st;
    long long check = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        while (!st.empty() && a[st.top()] < a[i]) {
            check += a[i];  // a[i] is the next greater value of a[st.top()]
            st.pop();               // pop() returns nothing: read top() first
        }
        st.push(i);
    }
    return check;
}

long long withArray(const vector<int>& a) {
    vector<int> st(a.size());
    int top = 0;  // st[0..top-1] is the stack
    long long check = 0;
    for (int i = 0; i < (int)a.size(); i++) {
        while (top > 0 && a[st[top - 1]] < a[i]) {
            check += a[i];
            top--;
        }
        st[top++] = i;
    }
    return check;
}

int main() {
    int n = 1000000;
    vector<int> a(n);
    for (int& x : a) x = nextRand(1000000);
    long long x = withLibrary(a), y = withArray(a);
    cout << "n = " << n << "\n";
    cout << "library stack: sum of answers = " << x << "\n";
    cout << "array stack:   sum of answers = " << y << "\n";
    cout << "same: " << (x == y ? "yes" : "no") << "\n";
}
