## Samasya

**Apne type ke aage aur peeche `++` kaise likhte hain?**

```text
Input       Output
2           14/8/2024 15/8/2024 17/8/2024
14 8 2024   30/4/2025 1/5/2025 3/5/2025
30 4 2025
```

14 August ke liye `old` 14 hai, `d` 15 banta hai, aur do steps aur use 17 karte hain.

## Samasya samjho

- `++(++d)` do din aage jaata hai, kyunki andar wali call `d` khud wapas deti hai.
- Dummy `int` sirf postfix roop ki pehchaan hai; uski value kabhi use nahi hoti.

> **Note:** 1900 aur 2100 leap year nahi hain, 2000 hai.

## Hal tak pahuncho

### Example 1: saal ke aakhri din

31 December 2030 lo. `old = d++` copy mein 31/12/2030 rakhta hai aur `d` badhata hai: day 31 paar karta hai to 1 banta hai, month 12 paar karta hai to 1 aur year 2031. Phir `++(++d)` 3/1/2031 deta hai.

**Kyun ye example?** ek hi step mein teeno carry hote hain, aur `d++` ke dono results saaf alag hain.

### Brute force

1 January 1900 se din gino, ek jodo aur wapas date banao. Sahi hai, aur ek carry wale step se bahut lamba.

### Optimal

Aage badhna ek hi baar likho, prefix roop mein: din jodo, month aur year mein carry karo, `d` ko reference se return karo. Postfix roop date copy karta hai, prefix ko call karta hai aur copy value se return karta hai. Wo reference return nahi kar sakta, kyunki copy function khatam hote hi mar jaati hai.

## Code likho

Ek `Date` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: postfix roop se badli hui date return karna; phir `old` aur `d` ek jaise print hote hain.

**Prefix badalta hai aur khud ko deta hai; postfix yaad rakhta hai, badalta hai, aur yaad wali deta hai.**
