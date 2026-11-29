#include <bits/stdc++.h>
#include <ext/pb_ds/assoc_container.hpp>
#include <ext/pb_ds/tree_policy.hpp>
using namespace std;
using namespace __gnu_pbds;

// std::set cannot say "how many elements are below v" in O(log n). The GCC extension
// __gnu_pbds::tree with tree_order_statistics_node_update keeps a subtree size in every
// node, so order_of_key(v), the number of elements < v, is O(log n). Not standard C++:
// it works with g++ (the usual judge compiler), not with MSVC.
typedef tree<int, null_type, less<int>, rb_tree_tag, tree_order_statistics_node_update> ordered_set;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    ordered_set seen;
    string out;
    for (int i = 0; i < n; i++) {
        int v;
        cin >> v;
        out += to_string(seen.order_of_key(v));                                // viz: count
        out += i + 1 < n ? ' ' : '\n';
        seen.insert(v);                                                        // viz: add
    }
    cout << out;
    return 0;
}
