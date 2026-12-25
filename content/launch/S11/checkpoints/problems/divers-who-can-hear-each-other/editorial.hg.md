## Samasya

**Har chamber ke liye wo chambers gino jo dono pahunch me se chhoti ke andar hain.**

```text
Input       Output
5           1 3 2 3 1
1 2 1 4 4
1 2
2 3
3 4
4 5
```

Paanch chambers ek line hain. Diver 2 ki pahunch 2 tunnels hai, to wo divers 1, 3 aur 4 se judta hai. Diver 3 sirf 1 tak pahunchta hai, to wo 2 aur 4 se judta hai, 5 se nahi.

## Samasya samjho

- Shart `distance ≤ min(r[i], r[j])` hai.
- Pahunch 0 se koi partner nahi, kyunki do divers ek chamber me nahi hote.
- Jawab me har chamber ki ek ginti hai.

> **Note:** Ek ginti n - 1 tak ho sakti hai, to har ginti 32 bit me aati hai.

## Hal tak pahuncho

### Example 1: teen chambers ka path

Path 1, 2, 3 lo jinki pahunch 2, 1, 5 hai. Divers 1 aur 2 ki doori 1 hai, dono ke andar. Divers 2 aur 3 bhi. Divers 1 aur 3 ki doori 2 hai: diver 1 aur diver 3 dono wahan tak pahunchte hain, to wo partners hain. Ginti 2, 2, 2 hai.

**Kyun ye example?** Pair ko dono radios chahiye, aur raasta teesre chamber se ja sakta hai.

### Brute force

Har chamber se tree search karo. 40000 chambers ke liye ye karib 1.6 billion steps hain.

### Optimal

Centroid lo. Uske hisse ka har pair ya to usse hokar jaata hai ya ek branch ke andar hai, jo baad me sambhalta hai. Usse jaane wale pair ki doori `d(i) + d(j)` hai, to dono shartein `d(j) ≤ r[i] - d(i)` aur `d(i) ≤ r[j] - d(j)` ban jaati hain. `r < d` wale chambers hatao. Chambers ko ghatte `d` se chalo, har wo `j` jiska `r[j] - d(j)` abhi ke `d` se kam nahi, Fenwick tree me `d(j)` par daalo, aur poochho kitne `r[i] - d(i)` tak hain. Ise poore hisse par ek baar aur har branch par minus sign ke saath chalao. Chamber khud ko dono runs me ginta hai, sivaay centroid ke, jise 1 ghatana padta hai.

## Code likho

Input padho, `countPartners` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:divers-who-can-hear-each-other-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: Sirf poochne wale diver ki pahunch check karna.

**Dono siron ki shart centroid par do inequalities ban jaati hai.**
