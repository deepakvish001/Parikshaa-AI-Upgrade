## Samasya

**Saare aircraft kram se serve karo aur bridge ko kam se kam hilao.**

```text
Input   Output
4       6
2 5
4 9
7 8
1 3
```

Ranges `2..5` aur `4..9` me `4..5` common hai. Agli range 7 se shuru hoti hai, to 2 dekar 7 par jao. Aakhri range 3 par khatam hoti hai, to 4 aur lagte hain.

## Samasya samjho

- Aircraft ka kram tay hai.
- Pehli height free me chun sakte ho.
- Sirf hilne me power lagti hai, rukne me nahi.

> **Note:** Bahut jaldi ek height chun lena hi trap hai. Kai heights barabar achchhi ho sakti hain.

## Hal tak pahuncho

### Example 1: chaudi shuruaat aur ek door wala aircraft

Ranges `10..30`, `20..40`, `50..60` lo. Best heights `10..30`, phir `20..30` hain. Teesri range inse nahi milti, to 20 dete hain aur sirf height 50 rakhte hain.

**Kyun ye example?** Isme dono moves dikhte hain: range kaatna, aur gap dena jiske baad ek height bachti hai.

### Brute force

Har aircraft ke liye input ki har end value ki kam se kam power rakho, aur pichhli har value try karo. 80000 values par ye namumkin hai.

### Optimal

Un heights ka set rakho jinki ab tak ki power sabse kam hai. Ye hamesha ek range hoti hai. Agli range isse mile to common hissa bina extra power ke milta hai. Agli range poori upar ho to gap ki har unit deni padti hai, aur sirf nayi range ka neeche wala end us price par milta hai. Neeche wala case ulta hai.

## Code likho

Input padho, `leastMovement` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jet-bridge-height-least-moveme-run]]

Time complexity O(n) hai aur extra space O(1) besides the input hai.

Aam galti: gap ke baad poori nayi range rakh lena. Andar wali heights zyada mehngi hain.

**Jab best choice abhi majboori nahi bani, to saari best choices rakho.**
