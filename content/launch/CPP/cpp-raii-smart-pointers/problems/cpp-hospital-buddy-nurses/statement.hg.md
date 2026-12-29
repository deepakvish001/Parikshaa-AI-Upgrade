Struct `Nurse` aur do functions likho jo do nurses ko **buddies** banayein jo ek doosre ko jaanti hon. Koi aur nurse ko hold na kare to wo destroy ho, **chahe uski buddy use ab bhi jaanti ho**. `n` duty posts ki nurses `shared_ptr<Nurse>` se rakhi jaati hain.

- `Nurse` `Counted` (diya hua: zinda nurses ginta hai) se inherit karti hai, `int id` aur constructor `Nurse(int id)` hai. Jo chahiye jodo.
- `void pairUp(const shared_ptr<Nurse>& a, const shared_ptr<Nurse>& b)`: `a` aur `b` (alag, khaali nahi) ko buddies banao. Har nurse ki zyada se zyada ek buddy: `a` aur `b` ki purani buddies bina buddy reh jaati hain.
- `shared_ptr<Nurse> buddyOf(const shared_ptr<Nurse>& a)`: `a` (khaali nahi) ki buddy, ya na ho ya ab zinda na ho to khaali pointer.

Program posts aur ek `onCall` pointer rakhta hai. Nayi nurses ko id `1, 2, 3, ...`.
