**`struct node *join_chains(struct node *morning, struct node *express)` likho.** Ye chitthiyon ki do linked lists ko, jo pehle se `round` se sorted hain, ek sorted list mein jodta hai aur uska pehla node return karta hai.

Jab morning chitthi aur express chitthi ka round same ho, to **express chitthi pehle aati hai**. Ek hi list ki chitthiyan apna order rakhti hain.

```c
struct node { int round; int tag; struct node *next; };
```

Naye nodes mat banao: sirf `next` pointers badlo. Koi bhi list khaali (`NULL`) ho sakti hai. Koi chitthi kho jaye, copy ho ya badal jaye to program `broken` print karta hai.
