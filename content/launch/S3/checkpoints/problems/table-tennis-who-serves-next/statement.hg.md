Score `a : b` hai (player `A` ke `a`, player `B` ke `b`). **Agla point kaun serve karega?** Aise `t` scores ke jawab do.

Serve ka rule:

- Pehla serve `A` karta hai.
- Jab tak game normal hai, har `k` points khele jaane ke baad serve doosre player ke paas jaata hai (dono ke points mila kar).
- Jaise hi **dono** ke kam se kam `m` points ho jaate hain, serve **har** point ke baad badalta hai.
- `2m` hamesha `k` ka multiple hota hai, isliye score `m : m` par `k` points ka ek block abhi khatam hua hota hai.

Function `serverNext(k, m, a, b)` likho (Python aur C me: `server_next`) jo letter `A` ya `B` lautaye.
