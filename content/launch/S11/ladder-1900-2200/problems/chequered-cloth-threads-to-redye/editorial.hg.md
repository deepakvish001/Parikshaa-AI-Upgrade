## Samasya

**Har demand ke baad batao ki kam se kam kitne dhaage dobara rangne padenge, ya demand namumkin hai.**

```text
Input   Output
2 2 5   1
1 1 1   2
2 2 1   2
2 1 0   2
1 2 0   -1
1 2 1
```

Pehli demand ke liye ek dhaaga chahiye. Doosri do naye dhaagon ki hai, to ek aur. Teesri dono groups ko jodti hai, aur har taraf do dhaage hote hain. Chauthi pehle se sach hai aur paanchvi usse takraati hai.

## Samasya samjho

- Har dhaaga ek haan ya na ka faisla hai: dobara rangna ya nahi.
- `f = 1` kehta hai ki dono faisle alag hon, `f = 0` kehta hai same hon.
- Reject hui demand sab kuch waise hi chhod deti hai.

> **Note:** Jo dhaaga kisi demand me nahi aata wo kabhi nahi rangta, to wo kuch nahi jodta.

## Hal tak pahuncho

### Example 1: do chhote groups jo jud jaate hain

Demands (1,1,1), (1,2,1) aur (2,3,1) lo. Pehle group me warp 1 ek taraf hai aur weft 1, 2 doosri taraf: cost 1. Doosra group warp 2 aur weft 3 ka hai: cost 1. Ab (1,3,0) kehti hai ki warp 1 aur weft 3 same faisla lein. Sides 2 aur 3 ban jaati hain, to cost 2 hai.

**Kyun ye example?** Join dono groups ko ek khaas tareeke se jodta hai, isliye side counts sahi se milane padte hain, seedha jodna kaafi nahi.

### Brute force

Har demand ke baad poora graph search karo, har dhaage ko side do aur har group ki chhoti side jodo. 50000 demands par ye lagbhag 2.5·10^9 steps hai.

### Optimal

Dhaagon ka graph socho jahan har demand ek edge hai jo same ya alag kehti hai. Ek connected group me ek dhaage ka faisla baaki sab tay kar deta hai, aur sirf do tareeke hain. Isliye jawab har group ki chhoti side ka jod hai. Groups sirf judte hain. Union-find rakho jisme har link ki parity aur har root ke do counts hon. Do roots judein to unki purani cost ghatao, link alag kahe to chhote root ke counts swap karo, jodo, aur nayi cost add karo. Agar dono dhaagon ka root pehle se same hai to sirf parity check karo.

## Code likho

Input padho, `redye` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chequered-cloth-threads-to-red-run]]

Time complexity O((n + m + q) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: Ulti parity se judte waqt counts ko bina swap kiye jod dena.

**Same ya alag wali shartein har group me ek hi azaad bit chhodti hain, to har bit ki sasti value chuno.**
