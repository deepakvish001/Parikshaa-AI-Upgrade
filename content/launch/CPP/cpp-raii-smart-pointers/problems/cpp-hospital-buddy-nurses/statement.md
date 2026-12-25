A hospital has `n` duty posts. The nurse at a post is held by a `shared_ptr<Nurse>`. Two nurses can be **buddies**: each one knows the other. When nobody else holds a nurse, she must be destroyed, **even though her buddy still knows her**.

**Write the struct `Nurse` and two functions.**

- `Nurse` inherits from `Counted` (given: it counts the nurses alive), has a member `int id` and the constructor `Nurse(int id)`. Add what you need.
- `void pairUp(const shared_ptr<Nurse>& a, const shared_ptr<Nurse>& b)` makes `a` and `b` buddies. `a` and `b` are two different nurses, both not empty. A nurse has one buddy at most: the old buddies of `a` and of `b` are left without one.
- `shared_ptr<Nurse> buddyOf(const shared_ptr<Nurse>& a)` gives the buddy of `a`, or an empty pointer if she has none or the buddy no longer exists. `a` is not empty.

The program around them is written for you. It keeps the posts, and one `onCall` pointer that can hold one nurse. New nurses get ids `1, 2, 3, ...`.
