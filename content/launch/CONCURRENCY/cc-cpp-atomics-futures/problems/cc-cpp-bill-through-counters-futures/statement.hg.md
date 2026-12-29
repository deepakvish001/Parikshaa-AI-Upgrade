Ek bill `k` desks se guzarta hai, har desk ek thread. **Function likho**
`void desk(std::future<long long> before, std::promise<long long> after, int id, Work work)`.

- Wo pichli desk ke total ka wait karta hai. Total `x` aaye to naya total `work(id, x)` hai. Use `after` se bhejo.
- `work` **kuch bhi** throw kar sakta hai: `OutOfStock` (usmein field `missing` hai), koi aur standard exception, ya saada `int`. Wahi exception, usi type ka, `after` se aakhri sire tak pahunchna chahiye.
- Agar `before` pehle hi exception laaye, to use bina badle aage bhejo aur `work` **call mat karo**.

Desks start karne aur aakhri future padhne wala program likha hua hai.
