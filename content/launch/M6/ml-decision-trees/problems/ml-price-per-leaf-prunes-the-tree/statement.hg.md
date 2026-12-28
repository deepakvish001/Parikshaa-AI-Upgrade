Yield ki ek tree bahut badi ho gayi hai. Har node $v$ ko apni cost $R(v)$ pata hai: agar tree wahin khatam ho to uske kheton par squared error. Sawaal kabhi nuksaan nahi karta: node ki cost uske dono children ki cost ke jod se kam nahi hoti.

Kisi node par **pruning** ka matlab hai uske neeche ka sab kuch hata kar use leaf bana dena. Kisi bhi nodes par prune kar sakte ho, ya kahin nahi. Tree chhoti rahe, isliye ab har leaf ka daam $\alpha \ge 0$ hai. Kati hui tree ka bill hai

$$B_\alpha = \sum_{v \in \text{leaves}} R(v) + \alpha \cdot (\text{leaves ki ginti})$$

Har daam ke liye sabse chhote bill wali tree rakhi jaati hai, aur agar kai hon to **sabse kam leaves** wali. $\alpha$ 0 se badhta hai to ye tree sirf kuch hi daamon par badalti hai.

**`prune_by_price(left, right, cost, asked)` likho.** Node 0 root hai; leaf ka `left = right = -1` hai; baaki nodes ke number kisi bhi kram mein ho sakte hain. `cost` mein poore numbers hain aur `asked` daamon ka array hai. Teen cheezein return karo:

- `prices`: pehle `0`, phir 0 se upar ka har wo daam jahan rakhi hui tree badalti hai, badhte kram mein;
- `leaves`: unmein se har ek ke liye, **usi** daam par rakhi hui tree mein leaves ki ginti;
- `answers`: `asked` ke har daam ke liye, us daam par rakhi hui tree mein leaves ki ginti.

Badlaav wale daam par bills barabar hote hain, isliye wahan chhoti tree hi rakhi jaati hai. Ek hi daam par kai branches ja sakti hain: wo ek hi entry hai. Inputs ko mat badalna.
