## Samasya

**Kisi bhi naam ka vector uske pieces se banao, phir wo jaana hua naam dhoondho jo lagbhag usi disha mein ho.**

```text
Input       Output
1           3 0 0.894427 1.000000 1.000000
2 5 2 4 4
pur 3 3
gao 1 0
4 0
2 0
9 9
-1 3
0 3
1
apur
```

Rows 3, 1 aur 1 ka sum (3, 3) hai, aur 3 se divide karne par (1, 1) milta hai. `pur` (3, 1) par hai, cosine 0.894427; `gao` ke saath 0.707107 hai.

## Samasya samjho

- `<pur` aur `apur` alag pieces hain: nishaan naam ki shuruaat ko uske beech se alag karte hain.
- Jaana hua naam $k + 1$ se divide karta hai, kyunki uska own vector ek aur hissa hai.
- Jaane hue naam apne bane hue vectors se milaye jaate hain, sirf `own` se nahi.

> **Note:** Table mein rows ki ginti tay hai. Alag pieces ek row mein gir sakte hain, isse thoda noise aata hai, par pieces ki list nahi rakhni padti.

## Hal tak pahuncho

### Example 1: ek number wali table

`lo` = `hi` = 3 lo aur naya naam `om`. Nishaan ke saath ye `<om>` hai, pieces `<om` aur `om>`. Agar unki rows mein 4 aur -1 hain, to vector 1.5 hai. Agar `om` jaana hua hota aur own value 6 hoti, to (4 - 1 + 6) / 3 = 3 hota.

**Kyun ye example?** Isme dono rules dikhte hain, aur ye bhi ki own vector se divisor bhi badalta hai.

### Brute force

Har vector number by number banao aur har jodi ko loops mein milao. 300 pooche gaye naam, 300 jaane hue aur 32 numbers par sirf milane mein lagbhag 2.9 million products hain, plain Python mein dheema.

### Optimal

Ek helper likho jo words ki list ko table bana de. Har word ke row numbers jama karo, `buckets[ids].sum(axis=0)` lo, own vector ho to jodo, aur hisson ki ginti se divide karo. Phir har row ki length 1 karo, jahan length 0 ho wahan 1 lo. Dono tables ke product mein saare cosine hain. Jahan naam khud se milta hai wahan minus infinity rakho aur sabse bade ke kaafi paas wala pehla column lo.

## Code likho

Input padho, `read_names` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((V + Q) · L · (hi - lo + 1) + Q · V · d) hai aur extra space O((V + Q) · d + Q · V) hai.

Aam galti: Naam ko khud race mein chhod dena. Tab jaana hua naam hamesha khud ko cosine 1 ke saath paata hai.

**Naya word khaali nahi hota: uske pieces ka matlab pehle se maloom hai.**
