## Samasya

**Har attachment ke liye doosre kisano ke un attachments me sabse bada daam batao jo iske saath koi hook point share nahi karte.**

```text
Input         Output
4 3           70 50 70 -1
1 2 4 7
1 2 3 4
50 70 20 90
```

Attachment 0 sirf hook 0 use karta hai, to hooks 1 aur 2 khaali hain. Unke andar wale attachments ke daam 70 aur 20 hain, aur dono doosre kisano ke hain. Jawab 70 hai.

## Samasya samjho

- `a[i]` hook points ka set hai jo bits me likha hai.
- Partner me `a[i] & a[j] = 0` hota hai, yaani `a[j]` khaali hooks ke andar hai.
- Partner ka maalik `f[i]` se alag hona chahiye.

> **Note:** Ek kisan ke kai attachments ho sakte hain, aur kisi set ke sabse mehenge kai ussi ke ho sakte hain.

## Hal tak pahuncho

### Example 1: do hooks aur teen maalik

Daam lo 40 (kisan 1, hook 0), 30 (kisan 1, hook 1) aur 10 (kisan 2, hook 1). Dono hooks wale set ka best kisan 1 ka 40 hai, aur doosre kisan ka best 10. Kisan 1 bina hook wale attachment se poochhe to use 10 milta hai, 30 nahi.

**Kyun ye example?** Doosra sabse bada daam 30 yahan bekaar hai kyunki uska maalik sabse bade wale ka hi hai.

### Brute force

Har do attachments ka pair check karo. 50000 attachments par ye 2.5 billion checks hain, jo bahut slow hai.

### Optimal

Partner ka set `a[i]` ke complement ke andar hona chahiye. To har mask ke liye uske saare submasks me best daam chahiye. Har mask par teen numbers rakho: best daam, uska maalik, aur kisi doosre maalik ka best daam. Shuruaat attachments se karo. Phir sum over subsets wala loop bit dar bit chalao, jodne ki jagah do states ko merge karo. Aakhir me complement dekho: best ka maalik tum nahi ho to best lo, warna doosra.

## Code likho

Input padho, `bestPartner` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-borrowed-partner-attachme-run]]

Time complexity O(n + 2^m · m) hai aur extra space O(2^m) hai.

Aam galti: maalik dekhe bina do sabse bade daam rakhna, ya naya best aane par purana best kho dena.

**Jab ek group mana ho, to alag groups ke do best kaafi hain.**
