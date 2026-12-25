## Samasya

**Wo kram gino jo booths ka ek hissa badhate hain aur har booth apni time window me lete hain.**

```text
Input   Output
3       2
1 3
1 1
2 3
```

Booth 2 sirf ghante 1 me taiyaar hai, to shuruaat wahi hai; baaki do kisi bhi kram me aate hain.

## Samasya samjho

- Inspect hue booths hamesha ek juda hua hissa hote hain.
- Length `L` wala hissa theek ghante `L` ke baad poora hota hai.
- Isliye hisse me aakhri juda booth ghante `L` me inspect hota hai.

> **Note:** Ghante ke liye alag dimension nahi chahiye: hissa khud bata deta hai.

## Hal tak pahuncho

### Example 1: teen booths, ek der se khulne wala

3 booths lo, windows 1 se 3, 1 se 2 aur 3 se 3. Akele hisse 1, 1, 0 dete hain. Booth 1-2 me dono sire ghante 2 me fit hain, to 2. Booth 2-3 me booth 3 ghante 2 me taiyaar nahi, par booth 2 hai, jo {3} wale hisse me judta hai jiske 0 tareeke hain. To ye 0. Poori road ghante 3 me booth 1 ya 3 par khatam hoti hai: booth 3 se 2, booth 1 se 0, jawab 2.

**Kyun ye example?** Ek sira fit hone par bhi hisse ke tareeke zero ho sakte hain.

### Brute force

Har kram aazmakar check karo. Sirf valid kram hi 2^2499 tak ho sakte hain.

### Optimal

Maano `f(l, r)` booths `l` se `r` ko pehle `L = r − l + 1` ghanton me inspect karne ke tareeke hain. Aakhri booth hisse ka koi sira hai. Agar booth `l` ghante `L` me taiyaar hai, to `f(l+1, r)` jodo. Agar booth `r` taiyaar hai, to `f(l, r−1)` jodo. Badhti length se bharo aur sirf ek row rakho, to memory linear hai.

## Code likho

Input padho, `countOrders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:booth-row-inspection-orders-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: sirf aakhri ghanta check karna. Booth ka pehla ghanta bhi hota hai, aur shuru wala booth ghante 1 me taiyaar hona chahiye.

**Jab process ek interval rakhta hai, to uske sire aur time ek hi jaankari hain.**
