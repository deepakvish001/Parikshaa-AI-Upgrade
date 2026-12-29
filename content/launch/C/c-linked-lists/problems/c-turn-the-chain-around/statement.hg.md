**`struct node *turn_blocks(struct node *head, int k)` likho.** Linked list ko aage se `k` nodes ke groups mein baanto; aakhri group chhota ho sakta hai. Group 1, 3, 5, waghera ke andar ka order ulta karo. Group 2, 4, 6, waghera ka order waisa hi rehta hai. Chhota aakhri group bhi apne number ke hisaab se isi rule par chalta hai. Naya pehla node return karo.

```c
struct node { int code; int tag; struct node *next; };
```

`tag` shuru mein node ki jagah hai, `1` se. Sirf `next` pointers badlo. Program check karta hai ki har `tag` apne hi node par apne hi `code` ke saath hai; warna wo `broken` print karta hai.
