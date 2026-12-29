Class `Chart` likho: sapling numbers ka tree, jahan number hataane par **uske neeche latka sab kuch** bhi hat jaata hai.

Naya number upar se shuru hota hai, chhota ho to **left**, bada ho to **right**, jab tak khaali jagah na mile. Har card ek `Node` (diya hua) hai, jo apne do children `unique_ptr<Node>` se own karta hai.

- `bool add(int x)`: `x` latkao. Number pehle se ho to kuch mat badlo aur `false` do.
- `int cut(int x)`: card `x` aur neeche ka sab hatao, kitne hate wo lautaao (`x` na ho to `0`). Nodes sach mein destroy hon.
- `int depth(int x)`: `x` ka level; top card level `1`; na ho to `0`.

Program commands padhta hai aur answers ke saath zinda nodes ki ginti print karta hai.
