## Samasya

**Dukaan ke board ki do lines print karo.**

```text
Input   Output
9 21    Open: 9:00 to 21:00
        Hours: 12
```

Dukaan 9 baje khulti aur 21 baje band hoti hai, to 12 ghante khuli rehti hai.

## Samasya samjho

- `open_at` pehle wala time hai.
- `close_at` baad wala time hai.
- Dono 24 ghante wali ghadi ke poore ghante hain.

> **Note:** `:00` calculate karne wala number nahi hai. Wo bas har time ke baad print hota hai.

## Hal tak pahuncho

### Example 1: subah wali dukaan

7 se 10 tak khuli dukaan 7 se 8, 8 se 9 aur 9 se 10 wale ghante khuli hai. Yaani 3 ghante, jo 10 - 7 hai. Line 1 `Open: 7:00 to 10:00` hai.

**Kyun ye example?** Teen ghante haath se gine ja sakte hain, to subtraction check ho jaata hai.

### Brute force

Khulne se band hone tak ghante ek ek karke gin sakte ho. Sahi hai, par ek subtraction wahi number deta hai.

### Optimal

Pehli line me har time ke turant baad `:00` print karo. Phir closing time me se opening time ghatao aur `Hours: ` ke baad print karo.

## Code likho

Input padho, `print` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kirana-shop-opening-hours-sign-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: farak me 1 jodna, jisse ghante ki jagah ghadi ke nishaan gin liye jaate hain.

**Do time ke beech ghante: baad wala minus pehle wala.**
