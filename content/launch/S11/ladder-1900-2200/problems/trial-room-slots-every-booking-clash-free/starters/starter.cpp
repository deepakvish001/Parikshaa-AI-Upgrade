#include <bits/stdc++.h>
using namespace std;

// Booking i pairs assistant a[i] with customer c[i]. Return a slot (1..d) for each booking.
// helpers go here

vector<int> assignSlots(int n, int d, const vector<int>& a, const vector<int>& c) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d;
    cin >> n >> d;
    vector<int> a(n * d), c(n * d);
    for (int i = 0; i < n * d; i++) cin >> a[i] >> c[i];
    // solve and print
    return 0;
}
