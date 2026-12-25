Film set par reels ek chain mein rakhi hain. Har reel ek node hai jisme `code`, `tag` (shuru mein uski jagah, `1` se) aur pointer `next` hai. Editor chain ko aage se `k` reels ke bundles mein baant-ta hai. Aakhri bundle chhota ho sakta hai.

**`struct node *turn_blocks(struct node *head, int k)` likho.** Ye bundle 1, 3, 5, waghera ke andar ka order ulta karta hai. Bundle 2, 4, 6, waghera ka order waisa hi rehta hai. Chhota aakhri bundle bhi apne number ke hisaab se isi rule par chalta hai. Naya pehla node return karo.

```c
struct node { int code; int tag; struct node *next; };
```

Sirf `next` pointers badlo. Program check karta hai ki har `tag` apne hi node par apne hi `code` ke saath hai; warna wo `broken` print karta hai.
