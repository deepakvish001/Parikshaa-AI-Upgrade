## Samasya

**a ≤ A, b ≤ B wali wo jodiyan gino jinme g = gcd(a, b) groups ki ginti (a + b) / g ko divide karta hai.**

```text
Input   Output
6 10    45
```

Size 1 se 38 coprime jodiyan. Size 2 ko x ≤ 3, y ≤ 5, coprime aur even sum chahiye: 5 jodiyan. Size 3 ko x ≤ 2, y ≤ 3 aur 3 se divide hone wala sum chahiye: 2 jodiyan. Size 4 se koi nahi.

## Samasya samjho

- Har jodi ka ek hi g hota hai.
- Ek aag hamesha theek hai, to saari coprime jodiyan good hain.
- Jawab 32 bits se bada ho sakta hai.

> **Note:** Niyam ke liye a + b, g · g ka multiple hona chahiye, isliye bade g mumkin nahi.

## Hal tak pahuncho

### Example 1: 6 ka common factor

g = 6, d = 2: x = 2u aur y = 2v. 6, 2(u + v) ko tab divide karta hai jab 3, u + v ko kare. u ≤ 4 aur v ≤ 5 ke saath u ki pehli 3 values 5 jodiyan deti hain, har v ke liye ek. u = 4 par v 2 ya 5 hona chahiye: 2 aur. Kul 7.

**Kyun ye example?** Step 6 se 3 ho jaata hai kyunki d ka g ke saath common factor hai.

### Brute force

9 · 10^10 jodiyan, har ek me ek gcd.

### Optimal

g fix karo. Tab g ≤ x + y ≤ (A + B)/g, to g 800 se neeche hai. Sirf coprime x aur y rakhne ke liye saari jodiyan jodo, common prime wali ghatao, aur aise hi aage: har squarefree d ka sign mu(d). x = du, y = dv ke liye shart step | u + v banti hai jahan step = g / gcd(g, d). u ke poore rounds har v ke liye ek u dete hain. Aakhri round me rest aur over faisla karte hain. Saare g par M/g ka sum karib M log M hai.

## Code likho

Input padho, `countCamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-caravans-equal-fires-run]]

Time complexity O(M log M · log), M = min(A, B) hai aur extra space O(M) hai.

Aam galti: d nikaalne ke baad bhi step ko g rakhna. Jab g aur d ka common factor ho tab jodiyan chhoot jaati hain.

**Pehle gcd fix karo, aur dekho ki shart use kitna baandhti hai.**
