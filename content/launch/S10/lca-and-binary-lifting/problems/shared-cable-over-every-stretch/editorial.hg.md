## Samasya

**Route ke saare stretches ke liye substation se saanjhi cable ki length jodo.**

```text
Input       Output
5 5         85
1 1 2 2
10 4 3 5
4 5 4 3 2
```

Akeli entries 55 deti hain. Sirf pole 4 aur 5 wale stretches substation ke neeche cable share karte hain: har ek 10 metre, aise teen hain. To sum 85 hai.

## Samasya samjho

- Stretch ki common cable uske saare poles ke lowest common ancestor (LCA) par khatam hoti hai.
- Ek entry wale stretch ki common cable uska poora supply path hai.
- Stretches position se gine jaate hain, to alag jagah ke same stretches dobara gine jaate hain.

> **Note:** Jawab 2^31 se bada ho sakta hai, isliye 64-bit type lo.

## Hal tak pahuncho

### Example 1: ek route jo neeche, upar aur phir neeche jaata hai

Poles 1, 2, 3 ki line lo jisme lines 7 aur 2 metre ki hain, aur route `3 1 3`. Akeli entries 9, 0 aur 9 deti hain. Dono padosi jodiyan pole 1 par milti hain, value 0, to lambe stretches kuch nahi jodte. Sum 18 hai.

**Kyun ye example?** Beech ki ek neeche value uske paar jaane wale har stretch ko chhota kar deti hai. Minimum bilkul yahi karta hai.

### Brute force

Har position se shuru karke stretch ko ek-ek pole badhao aur common pole rakho. 50000 entries ke liye karib 1.25 billion stretches hote hain.

### Optimal

`b[j]` ko entry `j` aur `j+1` ke LCA ki substation se doori maano. Stretch me ye saare LCAs poore stretch ke LCA par ya usse neeche hote hain. Kam se kam ek jodi wahin par alag hoti hai. To stretch ki value uski `b` values ka minimum hai. Har LCA binary lifting se nikaalo. Phir `b` par (value, width) ke stack ke saath chalo aur current jagah par khatam hone wale saare blocks ke minimums ka sum rakho. Akeli entries jod do.

## Code likho

Input padho, `commonCableSum` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shared-cable-over-every-stretc-run]]

Time complexity O((n + m) log n) hai aur extra space O(n log n) hai.

Aam galti: stretch ke sirf pehle aur aakhri pole ko dekhna. Beech ka pole kisi aur branch me ho sakta hai.

**Block ka LCA padosiyon ke LCAs me sabse upar wala hai, isliye block LCA ka sawaal block minimum ka sawaal ban jaata hai.**
