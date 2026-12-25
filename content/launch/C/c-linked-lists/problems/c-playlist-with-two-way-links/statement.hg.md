Director din ke shots ki list rakhta hai. Har shot ek node hai jisme `id` aur do pointers, `prev` aur `next`, hain. List apna pehla aur aakhri shot yaad rakhti hai. Din bhar shots judte, hatte aur khisakte hain.

```c
struct node { int id; struct node *prev; struct node *next; };
struct list { struct node *head; struct node *tail; };
```

**Ye teen functions likho.** Har ek mein `at == NULL` ka matlab hai "sabse aage".
- `void insert_after(struct list *l, struct node *at, struct node *x)`: node `x`, jo list mein nahi hai, `at` ke theek baad lagao.
- `void take_out(struct list *l, struct node *x)`: `x` ko list se nikaalo. Use free mat karo.
- `void move_after(struct list *l, struct node *x, struct node *at)`: `x`, jo list mein hai, ko `at` ke theek baad le jao. Agar `at == x` ho to kuch nahi badalta.

Pehle node ka `prev == NULL` hota hai, aakhri ka `next == NULL`, aur khaali list mein `head` aur `tail` dono `NULL`. Nodes program banata aur free karta hai. Ant mein wo list ko aage se aur peeche se padhta hai.
