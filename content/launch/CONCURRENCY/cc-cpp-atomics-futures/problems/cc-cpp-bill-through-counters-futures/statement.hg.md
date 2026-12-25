Ek badi dukaan har bill ko `k` desks se guzaarti hai. Har desk ek thread hai. Wo pichli desk se bill ka wait karti hai, apna kaam karti hai aur naya total aage bhejti hai.

**Function likho**
`void desk(std::future<long long> before, std::promise<long long> after, int id, Work work)`.

- Jab bill total `x` ke saath aaye, naya total `work(id, x)` hai. Use `after` se bhejo.
- `work` **kuch bhi** throw kar sakta hai: `OutOfStock` (usmein field `missing` hai), koi aur standard exception, ya saada `int`. Wahi exception, usi type ka, `after` se aakhri sire tak pahunchna chahiye.
- Agar `before` pehle hi exception laaye, to use bina badle aage bhejo aur `work` **call mat karo**.

Program desks ko start karta hai, pehli ko shuruaati total deta hai aur aakhri future padhta hai. Wo likha hua hai.
