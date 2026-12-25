Warden note karta hai ki kaunsa roll number kis room mein rehta hai. Purane records mein negative roll numbers hain, wo bhi valid hain. Register `m` buckets wali hash table hai, aur har bucket ek linked chain hai:

`typedef struct Node { int roll; int room; struct Node *next; } Node;`

`typedef struct { Node **bucket; int m; int size; } Register;`

**Register likho.** Nodes sirf `node_new(roll, room)` se banao aur sirf `node_free(node)` se lautao.

- `int reg_hash(int roll, int m)` `roll` ka `m` se remainder deta hai, hamesha `0` se `m - 1` tak. Jaise `m = 5` par roll `-7` bucket `3` mein jaata hai.
- `void reg_init(Register *r, int m)` `m` khaali chains banata hai.
- `int reg_put(Register *r, int roll, int room)`: `roll` pehle se ho to uska room badlo aur `0` return karo. Warna uski chain ke **aage** ek node jodo aur `1` return karo.
- `int reg_get(const Register *r, int roll, int *room)` room rakhta hai aur `1` return karta hai, ya roll na ho to `0`.
- `int reg_remove(Register *r, int roll)` node hataata hai aur `1` return karta hai, ya `0`.
- `void reg_free(Register *r)` har node aur bucket array lautata hai.

`size` rakhe hue rolls ki ginti hai. `main` likha hua hai; wo tumhari chains par chal kar unhe print bhi karta hai.
