#include <bits/stdc++.h>
using namespace std;

// Heights of 8 buildings along a street, from left to right.
// For each building we want four answers, all with one stack pass each.

// Next greater to the right: indices wait until a taller building comes.
vector<int> nextGreater(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] < a[i]) { ans[st.back()] = i; st.pop_back(); }
        st.push_back(i);
    }
    return ans;
}

// Next smaller to the right: the same loop with the comparison turned around.
vector<int> nextSmaller(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] > a[i]) { ans[st.back()] = i; st.pop_back(); }
        st.push_back(i);
    }
    return ans;
}

// Previous greater to the left: throw away everything that is not greater,
// and the top that is left is the answer for i.
vector<int> prevGreater(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] <= a[i]) st.pop_back();
        if (!st.empty()) ans[i] = st.back();
        st.push_back(i);
    }
    return ans;
}

// Previous smaller to the left.
vector<int> prevSmaller(const vector<int>& a) {
    int n = a.size();
    vector<int> ans(n, -1);
    vector<int> st;
    for (int i = 0; i < n; i++) {
        while (!st.empty() && a[st.back()] >= a[i]) st.pop_back();
        if (!st.empty()) ans[i] = st.back();
        st.push_back(i);
    }
    return ans;
}

// The answers are indices; print the height there, or - when there is none.
void row(const string& name, const vector<int>& idx, const vector<int>& a) {
    cout << name;
    for (int j : idx) {
        if (j < 0) cout << " -";
        else cout << " " << a[j];
    }
    cout << "\n";
}

int main() {
    vector<int> a = {4, 9, 2, 7, 7, 3, 8, 1};
    cout << "i            :";
    for (int i = 0; i < (int)a.size(); i++) cout << " " << i;
    cout << "\n";
    cout << "height       :";
    for (int x : a) cout << " " << x;
    cout << "\n";
    row("next greater :", nextGreater(a), a);
    row("next smaller :", nextSmaller(a), a);
    row("prev greater :", prevGreater(a), a);
    row("prev smaller :", prevSmaller(a), a);
}
