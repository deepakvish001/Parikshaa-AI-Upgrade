A school canteen keeps a `map<string, int> book`: the coupons each child holds. **A name is in the book only while that child has at least one coupon.**

**Write four functions.**

- `int give(map<string, int>& book, const string& name, int k)`: the child gets `k` more coupons. Return the new number.
- `int spend(map<string, int>& book, const string& name, int k)`: the child uses `k` coupons and you return how many are left. If the child has fewer than `k`, change nothing and return `-1`.
- `int held(map<string, int>& book, const string& name)`: return the number of coupons, or `0` for a child not in the book.
- `bool passCoupons(map<string, int>& book, const string& from, const string& to, int k)`: `from` hands `k` coupons to `to`. If `from` has fewer than `k`, change nothing and return `false`. `from` and `to` may be the same child.

`main` is written for you. After every request it prints your answer and `book.size()`, so a name that should not be there is seen.
