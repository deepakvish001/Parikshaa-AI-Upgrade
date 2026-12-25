Post office mein chitthiyon ki do chains hain: morning chain aur express chain. Har chitthi ek node hai jisme `round` number, `tag` aur pointer `next` hai. Har chain mein aage se peeche round kabhi ghatta nahi.

**`struct node *join_chains(struct node *morning, struct node *express)` likho.** Ye dono ko `round` ke hisaab se sorted ek chain mein jodta hai aur uska pehla node return karta hai. Jab morning chitthi aur express chitthi ka round same ho, to **express chitthi pehle aati hai**. Ek hi chain ki chitthiyan apna order rakhti hain.

```c
struct node { int round; int tag; struct node *next; };
```

Naye nodes mat banao: sirf `next` pointers badlo. Koi bhi chain khaali (`NULL`) ho sakti hai. Koi chitthi kho jaye, copy ho ya badal jaye to program `broken` print karta hai.
