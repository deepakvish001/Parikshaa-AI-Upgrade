## Samasya

**Pehle kuon ki wo choices gino jinme theek r oont bina paani ke rehte hain.**

```text
Input   Output
3 3 1   5
1 1 1
3 3 2
```

Zyada se zyada 1 thirsty oont ke saath saari 18 choices theek hain, kyunki kuan 3 par kabhi 2 oont zyada nahi hote. Bina thirsty oont ke 13 choices bachti hain. Jawab 18 − 13 = 5 hai.

## Samasya samjho

- `a_i` sirf wo pehla kuan hai jahan oont `i` jaata hai.
- Oont wapas west nahi jaate, to west ki mashak bhari reh sakti hain.
- Oonton ka kram ye badalta hai ki kaun thirsty hai, ye nahi ki kitne.

> **Note:** Kuan 1 ko har oont jaanta hai, to sweep ke ant me sab chun chuke hote hain.

## Hal tak pahuncho

### Example 1: 2 kuon par ek-ek mashak

2 kuan, har ek par 1 mashak, 2 oont jo dono ko jaante hain, r = 0. Sweep: kuan 2 par zyada se zyada 1 oont shuru kar sakta hai, to 0 oont (1 tarika) ya 1 oont (2 tarike). Kuan 1 par baaki shuru karte hain: 1 + 2 = 3 choices.

**Kyun ye example?** Sirf choice 2, 2 galat hai, aur kuan 2 ki shart use rok deti hai.

### Brute force

Saari choices par chalna matlab 100^200 tak choices.

### Optimal

Jo oont kuan v ya baad me shuru karte hain wo sirf v se aage ki mashak le sakte hain. Baaki thirsty hain, aur sabse bura v theek ginti deta hai. To "zyada se zyada r" ka matlab: har v par (starts ≥ v) ≤ (v se aage ki mashak) + r. v ko m se 1 tak chalao. Jo baad wale kuan ko jaanta hai wo v ko bhi jaanta hai, to agar j oont chun chuke hain, to know[v] − j abhi v chun sakte hain, chahe wo koi bhi hon. Limit theek ho to unme se x chuno. r − 1 wali ginti ghatao.

## Code likho

Input padho, `countChoices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:thirsty-camels-choose-a-well-run]]

Time complexity O(m · n^2) hai aur extra space O(n^2) hai.

Aam galti: kuan 1 se sweep karna. Tab yaad rakhna padta hai ki kaunse oont bache hain, kyunki wo alag kuon ko jaante hain.

**Us disha me sweep karo jisme candidates ka set sirf badhta hai, tab set ki jagah ek number kaafi hai.**
