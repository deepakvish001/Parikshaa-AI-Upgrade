## Samasya

**Maps ko random baantne par kitni baar kam se kam asli gap jitna bada gap aata?**

```text
Input         Output
1             -8.000000000 0.750000000
4 3
20 30 26 40
1100
1010
0101
0110
```

Asli gap 25 - 33 = -8 hai. Teen shuffles -12, 12 aur -2 dete hain; do ki doori 8 tak pahunchti hai. Asli draw jod kar 4 mein se 3 draws itne extreme hain.

## Samasya samjho

- Minutes riders ke hain aur wahi rehte hain; sirf maps ghoomte hain.
- Dono sign gine jaate hain, aur barabar doori bhi.
- p kabhi 0 nahi hota: asli draw hamesha gine hue draws mein hai.

> **Note:** Yahan koi bell curve nahi maani gayi. Test isliye chalta hai ki maps sach mein random draw se diye gaye the.

## Hal tak pahuncho

### Example 1: teen riders

Minutes 4, 6, 11 hain aur naya map sirf 11 wale ke paas hai. Gap 11 - 5 = 6 hai. Map 4 wale ko dene par 4 - 8.5 = -4.5, aur 6 wale ko dene par -1.5. Koi 6 tak nahi pahunchta, isliye p = 1 / 3.

**Kyun ye example?** Isse dikhta hai ki thode shuffles se chhota p kabhi nahi mil sakta.

### Brute force

Har shuffle ke liye riders ko do lists mein baanto aur do mean lo. Har rider aur shuffle par ek Python step, yaani 600,000 tak list steps.

### Optimal

Total $T$ fixed hai, isliye group sum $S$ akela gap tay karta hai. `shuffles @ minutes` ek product mein har $S$ deta hai. Gap ko $k(n-k)$ se multiply karo to $nS - kT$ milta hai, ek poora number; uska size asli wale se compare karo aur gino.

## Code likho

Input padho, `lucky_draw` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n B) hai aur extra space O(B) hai.

Aam galti: Do rounded means ko `>=` se compare karna. Groups ke size alag hon to 4.5 aur -4.5 aakhri bit mein alag ho sakte hain, aur tie chhoot jaata hai.

**Labels shuffle karo, data nahi, aur khud ko bhi gino.**
