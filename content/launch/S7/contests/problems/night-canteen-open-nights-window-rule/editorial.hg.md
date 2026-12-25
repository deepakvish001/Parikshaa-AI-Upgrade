## Samasya

**Khuli raatein aise chuno ki w raaton ke har block me lo se hi tak khuli hon, aur total sabse bada ho.**

```text
Input       Output
5 3 1 2     26
9 8 6 4 5
```

Pehli teeno values positive hain, par hi 2 hai, to unme se ek raat band rehni chahiye. Sabse chhoti, raat 3, band karne se 26 milta hai.

## Samasya samjho

- Raat ya to khuli hai ya band, aur sirf khuli raaton ki value judti hai.
- Niyam `w` raaton ke har block par hai, aur blocks ek doosre par chadhe hote hain.
- Values negative ho sakti hain, par `lo` nuksaan wali raat bhi khulwa sakta hai.

> **Note:** Raaton ko alag alag blocks me kaatna kaafi nahi, kyunki block kisi bhi raat se shuru ho sakta hai.

## Hal tak pahuncho

### Example 1: ek chhoti window

w = 2 lo, har block me zyada se zyada 1 khuli raat, aur values 3, 5, 3. Beech wali raat kholne se 5 milta hai. Dono kinare wali raatein kholne se 6 milta hai, jo behtar hai. Sabse badi akeli raat se shuru karna galat tha.

**Kyun ye example?** Isse dikhta hai ki sabse badi value pehle lene se do achhe padosi ruk sakte hain.

### Brute force

Saare khula-band plans try karo, har block check karo, best total rakho. 1000 raaton me 2^1000 plans hain.

### Optimal

Raat i tay karte waqt jo blocks abhi adhoore hain unme sirf aakhri `w - 1` raatein aati hain. Un raaton ke har pattern ke liye ab tak ka best total rakho. Nayi raat jodne ke liye bit 0 ya 1 lagao. Isse theek `w` bits bante hain, yaani ek poora block. Agar kam se kam `w` raatein ho chuki hain, to uske ones gino aur use tabhi rakho jab ginti `lo` se `hi` tak ho. Phir sabse purana bit hata do. Zyada se zyada 512 patterns aur 1000 raatein hain.

## Code likho

Input padho, `bestProfit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:night-canteen-open-nights-wind-run]]

Time complexity O(n · 2^w) hai aur extra space O(2^w) hai.

Aam galti: poora block banne se pehle lower limit check karna, ya use bilkul bhool jaana.

**Jab niyam sirf ek chhoti window dekhta hai, to wahi window state hai.**
