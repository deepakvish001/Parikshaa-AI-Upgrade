## Samasya

**Kitaab ki copy count kaise dhoondhein, aur kitaab na ho tab bhi safe kaise rahein?**

```text
Input      Output
3 4        lent 1 0
11 25 40   none 1
1 0 2      none 2
11         unknown
11
25
99
```

Book 11 slot 1 mein ek copy ke saath hai, to ek baar milti hai aur phir nahi. Book 25 slot 2 mein zero copies ke saath hai. 99 kisi slot mein nahi, isliye search NULL deti hai.

## Samasya samjho

- Gayab kitaab aur khali slot alag jawab hain: `unknown` aur `none k`.
- Search count ka address wapas deti hai, isliye `lend` asli array badalta hai.

> **Note:** `NULL` aisa pointer hai jo kahin point nahi karta; NULL hone par `*count` padhoge to program crash hoga.

## Hal tak pahuncho

### Example 1: dobara aaya number

Slots mein numbers 5 aur 5, copies 0 aur 4 lo. 5 ki request slot 1 par rukti hai aur `&copies[0]` deti hai. Ye pointer NULL nahi, to `lend` ise padhta hai, 0 paata hai aur 0 return karta hai. Jawab `none 1` hai, halaanki slot 2 mein copies hain, kyunki rule sirf pehla slot use karta hai.

**Kyun ye example?** isse dikhta hai ki zero count aur NULL pointer ek cheez nahi hain.

### Brute force

Har request par saare slots scan karo aur pehla match yaad rakho. 1000 slots aur 5000 requests par zyada se zyada 5 million steps hain, jo kaafi tez hai.

### Optimal

Pehle match par `&copies[i]` return karo aur loop bina match ke khatam ho to `NULL`. `lend` mein NULL test sabse pehle aata hai. Uske baad `*count` safe hai: zero ho to 0 return karo, warna pointer ke through ek ghatao aur 1 return karo. Pointer array ko hi point karta hai, isliye agli request nayi count dekhti hai.

## Code likho

Input padho, `find_copies` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * q) hai aur extra space O(1) hai.

Aam galti: count zero hone par NULL return karna, jisse "copy nahi" badal kar "kitaab pata nahi" ho jaata hai.

**Pointer follow karne se pehle NULL check karo.**
