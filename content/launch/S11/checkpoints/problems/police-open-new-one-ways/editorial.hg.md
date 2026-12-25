## Samasya

**Wo sabse kam nayi one-way galiyan batao jinke baad ek walk har gali theek ek baar chal sake.**

```text
Input   Output
8 7     3
1 2
1 3
4 5
5 4
6 7
7 8
8 6
```

Ek group ka surplus 2 hai aur do group circles hain. Kharch 2, 1 aur 1 hai, aur walk khuli reh sakti hai isliye ek bachta hai: 3.

## Samasya samjho

- Walk kahin se bhi shuru aur kahin bhi khatam ho sakti hai, par kood nahi sakti.
- Nayi galiyon par bhi chalna hai.
- Bina gali wale chauraahe ignore hote hain.

> **Note:** Group matlab wo galiyan jo direction bhoolne par ek doosre ko chhooti hain.

## Hal tak pahuncho

### Example 1: ek fork aur ek alag circle

Gali 1 se 2 aur 1 se 3 ek group hain: chauraahe 1 se aane se do zyada galiyan jaati hain, surplus 2. Galiyan 4 se 5 aur 5 se 4 surplus 0 wala circle hain. Kharch 2 aur 1, total 3, 1 ghata kar 2. Jaise 2 se 4 aur 4 se 1 jodo: tab walk 1, 2, 4, 5, 4, 1, 3 har gali ek baar chalti hai.

**Kyun ye example?** Fork ko wapsi chahiye aur circle tak pahunchna hai, aur ek gali dono kaam kar sakti hai.

### Brute force

0, 1, 2, ... galiyan har tareeke se jodkar check karo. Ye exponential badhta hai aur sirf chhote cases me chalta hai.

### Optimal

Har gali use karne wali walk tab hoti hai jab galiyan ek group me hon aur total surplus (positive out-minus-in ka sum) zyada se zyada 1 ho. Pehle band walk socho: har chauraaha balanced aur sab connected. Surplus `s > 0` wale group ko theek `s` nayi galiyan chahiye jo zyada incoming wale chauraahon se nikalein. Ye doosre group me ja sakti hain, to groups ko ek ring me jod bhi deti hain. Balanced group ko ring me judne ke liye ek nayi gali chahiye. To band walk ka kharch har group ke `max(1, s)` ka sum hai. Khuli walk inme se koi ek gali chhod sakti hai, to 1 ghatao. Poora market ek balanced group ho to 1 - 1 = 0 aata hai.

## Code likho

Input padho, `newStreets` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:police-open-new-one-ways-run]]

Time complexity O((n + m) · α(n)) hai aur extra space O(n) hai.

Aam galti: Surplus ke upar groups minus one jodna, jisse jodne wala kaam do baar ginta hai.

**Balance theek karne wali galiyan hi groups ko jodne wali bhi ho sakti hain.**
