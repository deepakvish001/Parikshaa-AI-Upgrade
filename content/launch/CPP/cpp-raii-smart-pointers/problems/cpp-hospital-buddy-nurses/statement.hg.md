Ek hospital mein `n` duty posts hain. Post wali nurse ek `shared_ptr<Nurse>` se pakdi hoti hai. Do nurses **buddies** ban sakti hain: dono ek doosre ko jaanti hain. Jab nurse ko aur koi na pakde, to wo destroy honi chahiye, **chahe uski buddy use abhi bhi jaanti ho**.

**Struct `Nurse` aur do functions likho.**

- `Nurse`, `Counted` se inherit karti hai (diya hua hai: zinda nurses ginta hai), usme member `int id` aur constructor `Nurse(int id)` hai. Jo chahiye wo jodo.
- `void pairUp(const shared_ptr<Nurse>& a, const shared_ptr<Nurse>& b)` `a` aur `b` ko buddies banata hai. `a` aur `b` do alag nurses hain, dono khaali nahi. Ek nurse ki zyada se zyada ek buddy hoti hai: `a` aur `b` ki purani buddies bina buddy ke reh jaati hain.
- `shared_ptr<Nurse> buddyOf(const shared_ptr<Nurse>& a)` `a` ki buddy deta hai, ya khaali pointer agar koi nahi ya buddy ab exist nahi karti. `a` khaali nahi hota.

Inke aas paas ka program likha hua hai. Wo posts rakhta hai, aur ek `onCall` pointer jo ek nurse ko pakad sakta hai. Nayi nurses ko ids `1, 2, 3, ...` milti hain.
