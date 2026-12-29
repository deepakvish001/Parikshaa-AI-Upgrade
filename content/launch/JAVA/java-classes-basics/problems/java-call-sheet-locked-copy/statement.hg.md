Class `CallSheet` likho: `n` scenes ke shooting minutes, jinka total `limit` se **kabhi zyada nahi**. Class ke andar scenes `0` se numbered.

- `new CallSheet(int[] minutes, int limit)`: diye gaye minutes limit ke andar hain.
- `boolean change(int i, int m)`: scene `i` ko theek `m` minutes do. Naya total limit paar kare to kuch mat badlo aur `false` do.
- `int minute(int i)`, `int total()`.
- `int[] minutes()`: saare scenes ke minutes.

Rule tab bhi tika rahe jo bhi program arrays ke saath kare. Wo **ek array** `plan` se **do sheets** banata hai, baad mein `plan` mein likhta hai, aur `minutes()` se mili arrays mein bhi. Isse koi sheet na badle: sirf `change` badal sakta hai.
