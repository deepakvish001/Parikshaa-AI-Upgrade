Write the struct `Nurse` and two functions that make two nurses **buddies** who know each other. When nobody else holds a nurse, she must be destroyed, **even though her buddy still knows her**. Nurses at the `n` duty posts are held by `shared_ptr<Nurse>`.

- `Nurse` inherits `Counted` (given: counts nurses alive), has `int id` and the constructor `Nurse(int id)`. Add what you need.
- `void pairUp(const shared_ptr<Nurse>& a, const shared_ptr<Nurse>& b)`: make `a` and `b` (different, not empty) buddies. A nurse has at most one buddy: the old buddies of `a` and `b` are left without one.
- `shared_ptr<Nurse> buddyOf(const shared_ptr<Nurse>& a)`: the buddy of `a` (not empty), or an empty pointer if none or the buddy no longer exists.

The program keeps the posts and one `onCall` pointer. New nurses get ids `1, 2, 3, ...`.
