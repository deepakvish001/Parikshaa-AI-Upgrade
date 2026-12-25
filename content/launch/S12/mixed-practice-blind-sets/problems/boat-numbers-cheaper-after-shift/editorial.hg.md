## Samasya

**Range ke wo numbers x gino jinke liye x + k paint karna x se sasta hai.**

```text
Input                 Output
6 2 5 5 4 5 6 3 7 6   3
6 11 1
```

6, 8 aur 10 me 1 jodne se 7, 9 aur 11 bante hain, aur ye sab paint karne me saste hain. Range ke baaki teen numbers mehenge ho jaate hain.

## Samasya samjho

- Price sirf likhe hue digits ko dekhta hai, to leading zeros nahi hote.
- `x + k`, `x` se lamba ho sakta hai.
- Range me 10^18 numbers ho sakte hain.

> **Note:** Jawab hai `hi` tak ki ginti minus `lo - 1` tak ki ginti.

## Hal tak pahuncho

### Example 1: carry kaam karte hue

x = 58 aur k = 67 lo. Sabse neeche wali place par 8 + 7 = 15, to naya digit 5 aur carry 1. Agli place par 5 + 6 + 1 = 12, to digit 2 aur carry 1. Yahan x khatam hota hai, aur naye number ka baaki hissa 0 + 1 = 1 hai. To naya number 125 hai.

**Kyun ye example?** Naya number purane se ek digit lamba hai, aur uska upar wala hissa sirf k aur carry se aata hai.

### Brute force

Range ka har number lo aur uske digits do baar jodo. 10^18 numbers par ye kabhi khatam nahi hota.

### Optimal

Sabse neeche wali place se jodo aur teen cheezein rakho: carry, kya ab tak chune hue x ke digits N ke digits se bade nahi, aur dono prices ka farak. Jab abhi chuna digit non-zero ho, to x wahin khatam ho sakta hai. Tab x + k ka upar wala hissa k ke neeche ke digits hata kar plus carry hai, to uska price turant pata hai, aur farak negative ho to number gin lo. Har x theek ek baar gina jaata hai.

## Code likho

Input padho, `cheaperBoats` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boat-numbers-cheaper-after-shi-run]]

Time complexity O(19 · 4 · 343 · 10) hai aur extra space O(4 · 343) hai.

Aam galti: x ke top digit par rukna aur k ke upar wale digits bhool jaana, ya leading zeros ke paise lena.

**Constant jodna ek digit DP hai jisme carry state me hota hai.**
