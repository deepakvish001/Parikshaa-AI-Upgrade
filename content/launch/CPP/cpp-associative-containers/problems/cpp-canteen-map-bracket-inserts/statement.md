A college canteen keeps a coupon book. A name gets an account **only when coupons are bought** in that name. Asking about a name, or trying to use a coupon, must never open an account. An account stays in the book even when its coupons drop to zero.

**Write the class `CouponBook`** with these functions.
- `void buy(const string& name, int k)` adds `k` coupons to `name`, opening the account if there is none.
- `bool use(const string& name)` takes one coupon away and returns `true`. If there is no account, or it has no coupon left, it changes nothing and returns `false`.
- `int ask(const string& name)` returns the coupons of `name`, or `-1` if there is no account.
- `const map<string, int>& all() const` returns the book.

The program around the class is written for you. It plays the day and at the end prints the whole book.
