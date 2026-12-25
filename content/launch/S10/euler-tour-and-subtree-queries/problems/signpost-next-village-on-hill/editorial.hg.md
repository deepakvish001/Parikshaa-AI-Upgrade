## Samasya

**Har pair ke liye u se t ke raaste ka pehla gaon batao.**

```text
Input         Output
7 5           5
1 1 2 2 3 5   1
2 7           5
2 3           4
7 1           3
4 4
1 6
```

Gaon 7, gaon 5 ke neeche hai jo gaon 2 ke neeche hai, to 2 se 7 ki taraf jawab 5 hai. Gaon 3, 2 ke neeche nahi hai, to upar 1 jaate hain. 7 se 1 ki taraf upar 5 jaate hain. Dono gaon same ho to jawab wahi gaon hai. Gaon 6, 3 ke neeche hai, to 1 se 6 ki taraf 3.

## Samasya samjho

- `parent[v]` gaon `v` se gaon 1 ki taraf agla gaon hai.
- Query me ek start `u` aur ek target `t` hai.
- Jawab `u` ka padosi hai, ya `t = u` hone par `u` khud.

> **Note:** u se nikalne wali sirf ek sadak t tak le jaati hai: ya to upar, ya neeche theek ek child me.

## Hal tak pahuncho

### Example 1: ek lambi branch wala fork

Sadkein 2-1, 3-1, 4-3, 5-4 lo. 1 par khade ho aur 5 jaana hai. Gaon 5, child 3 ke block me hai, to pehla kadam 3. 3 par khade ho aur 2 jaana hai: 2, 3 ke neeche nahi, to upar 1.

**Kyun ye example?** Ek query neeche jaati hai aur ek upar, aur bas yahi do cases hote hain.

### Brute force

t se tree me search karo aur dekho u kis gaon se mila. Har query me n steps, total karib 2.5 billion.

### Optimal

Tree ko ek baar depth first order me chalo aur entry time aur subtree size likho. t tabhi u ke neeche hai jab uska entry time u ke block me ho. Nahi hai to jawab parent[u]. Hai to u ke children us block ko entry order me lagataar tukdon me baante hain, isliye binary search se wo aakhri child lo jiska entry t se baad ka na ho.

## Code likho

Input padho, `nextVillages` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:signpost-next-village-on-hill-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: t se upar chalna jab tak parent u na ban jaaye. Ek lambi line me ye brute jitna slow hai, aur bade junction par u ke saare children scan karna bhi slow hai.

**Entry times "kis branch me t hai?" ko binary search bana dete hain.**
