Hostel mess me token numbers **queues** me rehte hain: naya token peeche judta hai, aur sirf aage wala token dekha ya nikala ja sakta hai. Cook Raju ko **stack** chahiye: jo token sabse baad me dala, wahi sabse pehle nikle.

Type `MessQueue` diya hua hai. Usme `push(x)` (peeche judo), `pop()` (aage wala nikal kar lautao), `front()` aur `size()` hain.

**Sirf `MessQueue` objects aur in chaar operations se class `MyStack` banao**, jisme:
- `push(x)`: `x` ko stack par rakho;
- `pop()`: upar wali value nikal kar lautao, ya stack khali ho to `-1`;
- `top()`: upar wali value bina nikale lautao, ya khali ho to `-1`;
- `empty()`: batao ki stack khali hai ya nahi.

Koi bhi operation slow wala ho sakta hai, bas ek call me queue par lagbhag ek hi pass ho.
