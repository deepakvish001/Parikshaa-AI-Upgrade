## Samasya

**Har range aur daam ki jodi ke liye sabse sasti common panna ginti aur uska kharcha nikaalo.**

```text
Input       Output
5 4         4 12
4 1 7 3 9   3 17
1 5 1 1     7 10
1 5 3 1     1 6
2 4 1 4
1 2 2 2
```

Doosre sawaal me jodna mehenga hai, to target 3 par aa jaata hai: 1 me 2 panne jodna 6 ka, aur 4, 7, 9 se kaatna 11 ka.

## Samasya samjho

- Har sawaal apne aap me alag hai.
- `u` har jode panne par aur `d` har kate panne par lagta hai.
- Barabar saste targets me sabse chhota chahiye.

> **Note:** Average jawab nahi hai, aur median tabhi sahi hai jab dono daam barabar hon.

## Hal tak pahuncho

### Example 1: ek daam mehenga

Panne 2, 6, 10 lo, u = 1 aur d = 3. Rank ceil(3 · 3 / 4) = 3 hai, to T = 10. Jodne ka kharcha 8 + 4 = 12. T = 6 par kharcha 4 + 12 = 16 hota.

**Kyun ye example?** Kaatne ka ooncha daam target ko sabse badi value tak dhakel deta hai.

### Brute force

Set ki har motai ko T maankar kharcha jodo. 40000 registers ke ek sawaal me 1.6 billion steps lag sakte hain.

### Optimal

T ko 1 badhao. Jis register me T tak panne hain uska kharcha u badhta hai, aur baaki har ek ka d ghatta hai. Aise c registers hon to badlav `u·c - d·(len - c)` hai. Ye negative tabhi nahi hota jab `c >= d·len/(u+d)`. To sabse chhota best T k-th smallest value hai, `k = ceil(d·len/(u+d))`. Har prefix ke liye panna ginti par segment tree ka ek version rakho, jisme count aur sum hon. Version r aur l-1 ka farq range batata hai. Rank k tak utro, aur chhode gaye left hisson ki ginti aur sum jodte jao. Kharcha unhi se nikalta hai.

## Code likho

Input padho, `bestThickness` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:register-binding-cheapest-comm-run]]

Time complexity O((n + q) log V), V = 10^6 hai aur extra space O(n log V) hai.

Aam galti: har sawaal me median lena.

**Do alag daam jawab ko median se kisi aur quantile par le jaate hain.**
