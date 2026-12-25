## Samasya

**Ghere me heights itni kam badlo ki har padosi pair apni limit me aa jaaye.**

```text
Input       Output
4           15
10 5 19 1
4 2 6 6
```

Slab 3 bahut ooncha aur slab 4 bahut neecha hai. Heights 10, 8, 10, 4 chaaron limits me aati hain aur kharcha 0 + 3 + 9 + 3 = 15 hai.

## Samasya samjho

- `gap[i]` slab `i` ko agle slab se jodta hai, aur `gap[n]` slab `n` ko slab 1 se.
- Nayi heights ko abhi wali heights ki range se bahar jaane ki zaroorat nahi padti.

> **Note:** Aakhri limit na ho to ye do heaps wali seedhi line hai.

## Hal tak pahuncho

### Example 1: teen slabs ka ghera

Heights 0, 6, 0 lo aur saare gaps 2. Slab 1 agar 0 par ho to slab 2, 2 ho sakta hai: cost 4. Slab 1 agar 1 par ho to slab 2, 3 aur slab 3, 1 hai: cost 1 + 3 + 1 = 5. Yaani `cost(0) = 4`, `cost(1) = 5`, aur search 0 par rehta hai.

**Kyun ye example?** Isse dikhta hai ki slab 1 ki height aage ka sab kuch tay karti hai.

### Brute force

Slab 1 ki har height try karo, saari heights ki table ke saath. Heights 10^9 tak hain, to ye kabhi khatam nahi hoga.

### Optimal

Slab 1 ko `v` par fix karo. Ghera ek line ban jaata hai jo `v` se shuru aur `v` par khatam hoti hai. Do heaps bend points rakhte hain; shuru me har side `n + 1` points `v` par deewar ki tarah khade hain. Ant me function ko `v` par padho: sabse chhoti value plus galat side wale har bend point ki doori. Saare costs aur limits milkar convex hain, isliye sabse kam cost `v` me convex hai, aur do paas wali values par binary search best `v` dhoondh leta hai.

## Code likho

Input padho, `ringCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mango-ring-path-slabs-run]]

Time complexity O(n log n log H), H is the largest height hai aur extra space O(n) hai.

Aam galti: ant me sabse chhoti value le lena. Wo slab `n + 1` ki kisi aur height ki hai, `v` ki nahi.

**Convex function ka kuch variables par minimum bhi convex rehta hai, isliye ghera bas ek search aur maangta hai.**
