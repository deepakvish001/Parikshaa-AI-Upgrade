## Samasya

**Kaunsa enum aur kaunse functions events ki list ke baad bhi har bed ki state sahi rakhte hain?**

```text
Input   Output
2 4     TAKEN
a 1     TAKEN refused
a 1     CLEANING
d 1     CLOSED
r 2     FREE 0
        TAKEN 0
        CLEANING 1
        CLOSED 1
```

Bed 1 `FREE` se `TAKEN` hota hai, doosra admit refuse karta hai, aur discharge ke baad `CLEANING` ho jaata hai. Bed 2 free hai, isliye repair use band kar deta hai.

## Samasya samjho

- Har event us bed ki abhi ki state se check hota hai.
- Ginti wali lines enum ke naamon ke order mein aati hain.

> **Note:** `r` do states se allowed hai, baaki har event sirf ek state se.

## Hal tak pahuncho

### Example 1: cleaning ke beech mein repair

Ek bed lo. `a` use `TAKEN` karta hai. `r` refuse hota hai, kyunki patient wale bed ki repair nahi ho sakti. `d` se wo `CLEANING` hota hai. Ab `r` chalta hai aur wo `CLOSED` hai. `a` refuse hota hai. `o` se `CLEANING` milta hai, `FREE` nahi.

**Kyun ye example?** isme dono refusal aur dono khaas rules dikhte hain.

### Brute force

Har bed ke liye `"FREE"` jaisa text rakho aur har rule mein `strcmp` lagao. Yahan speed theek hai, par kisi text mein spelling galti compiler nahi pakadta aur wo rule kabhi match hi nahi hota.

### Optimal

Enum har state ko naam wala poora number banata hai, isliye `==` aur `switch` chalte hain aur compiler naam jaanta hai. Naamon ka order unki values 0 se 3 tay karta hai, aur unke baad `STATE_COUNT` 4 ke barabar hai, isliye sab states par loop ko koi aur number nahi chahiye. `applyEvent` pointer leta hai, kyunki use caller ka bed badalna hai, copy nahi.

## Code likho

Input padho, `applyEvent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: abhi ki state check kiye bina state badal dena, jisse closed ya gande bed par patient aa jaata hai.

**Har state ko enum mein naam do aur har badlav sirf allowed state se hone do.**
