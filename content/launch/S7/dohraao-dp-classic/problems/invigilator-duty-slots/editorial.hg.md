## Samasya

**Duty slots se sabse zyada kamao, bina evening ke turant baad morning liye.**

```text
Input     Output
4         24
5 9 1 6
8 2 7 3
```

Din 1 aur 2 ke mornings, phir din 3 aur 4 ki evenings se 5 + 9 + 7 + 3 = 24 milta hai. Evening 8 se shuru karne par 9 wala morning chala jaata.

## Samasya samjho

- Har din teen choices hain.
- Sirf "evening, phir morning" mana hai.
- Evening ke baad evening chalti hai.

> **Note:** Har din bada slot chun lena niyam tod sakta hai.

## Hal tak pahuncho

### Example 1: lalchane wali evening

2 din lo, mornings 2, 8 aur evenings 6, 1. Evening 6 ke baad morning 8 mana hai. Choices 6 + 1 = 7 ya 2 + 8 = 10. Jawab 10 hai.

**Kyun ye example?** Din 1 ki badi evening achhi lagti hai par bada morning chheen leti hai.

### Brute force

Har din teeno choices try karo. Ye 3^100000 plans hain, kisi bhi computer ke bas ke bahar.

### Optimal

Ateet ki sirf ek baat aaj ko rokti hai, ki kal evening thi ya nahi. `free` rakho, jab nahi thi tab ka best total, aur `late`, jab thi. Bina evening wala naya din kisi ke bhi baad aaram hai, ya `free` ke baad morning. Nayi evening kisi ke bhi baad aa sakti hai. Dono me bada jawab hai.

## Code likho

Input padho, `bestPay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:invigilator-duty-slots-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: evening ke baad evening ko bhi mana kar dena.

**Har us haalat ke liye ek best value rakho jo aage ke options badalti hai.**
