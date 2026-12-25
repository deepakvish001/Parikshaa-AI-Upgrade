## Samasya

**Tanker bulane ke din aise chuno ki fee, diesel aur storage ka kharch sabse kam ho.**

```text
Input        Output
4            476
5 10 20 1
3 30 20 1
4 12 50 2
25 9 100 1
```

Din 1 ki call 5, 3 aur 4 litre deti hai: 20 + 120 + 3 + 8 = 151. Din 4 apne liye 100 + 225 deta hai. Kul 476.

## Samasya samjho

- Har call ki fixed fee hai, to baar baar bulana barbaadi hai.
- Storage har litre par har raat lagta hai.
- Bina need wala din bhi khareedne ka best din ho sakta hai.

> **Note:** Aaj ka sasta diesel kai dinon tak rakhna faayde ka ho sakta hai, to best call din bahut peeche ho sakta hai.

## Hal tak pahuncho

### Example 1: purani call jo abhi bhi best hai

Dinon ki need 1 aur 100 litre hai. Din 1 ka daam 2, din 2 ka 9, storage 0 aur fee nahi. Saare 101 litre din 1 par 202 me.

**Kyun ye example?** Daam ka fark purane din ke paksh me hi rehta hai, baad ki need kitni bhi badi ho.

### Brute force

Call dinon ka har set try karo aur har din ko uska sabse sasta source do. Ye `2^n` sets hain. Aakhri call din wala DP `O(n^2)` hai, 30000 ke liye slow.

### Optimal

Best plan me har call lagataar dinon ko serve karti hai. `D[i]` din `i` tak ki need, `K[j]` din `j` se pehle ki raaton ka storage sum, aur `W[i]` `need * K` ka sum maano. Din `j` ki call se din `j..i` ka kharch `fee[j] + (price[j] - K[j]) (D[i] - D[j-1]) + W[i] - W[j-1]` hai. `W[i]` hata do to ye `D[i]` me ek line hai jiski slope `price[j] - K[j]` hai. Slopes upar neeche hoti hain, isliye `D` ki values par Li Chao tree me lines rakho. `need[i]` 0 ho to `dp[i]` seedha `dp[i-1]` reh sakta hai.

## Code likho

Input padho, `dieselBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:diesel-drum-delivery-and-stora-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Lines ki deque lagana, jiske liye slopes kram me aani chahiye, ya bina need wale dinon ki fee dena.

**Har kharch ko call din ka hissa, aakhri din ka hissa aur ek product me todo: product hi line hai.**
