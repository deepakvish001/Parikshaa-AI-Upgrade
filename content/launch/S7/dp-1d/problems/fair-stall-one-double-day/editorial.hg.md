## Samasya

**Ek lagataar hisse ka sabse bada sum nikaalo, jisme andar ka ek din do baar gin sakta hai.**

```text
Input         Output
5             14
4 -2 6 -9 3
```

Din 1 se 3 ka sum 4 - 2 + 6 = 8 hai, aur din 3 par banner 6 aur jodta hai, yaani 14.

## Samasya samjho

- Hisse me kam se kam ek din hai.
- Banner optional hai.
- Banner nuksaan ko bhi double karta hai, isliye sirf achhe din par lagta hai.

> **Note:** Sirf nuksaan ho to jawab sabse chhota nuksaan hai, bina banner ke.

## Hal tak pahuncho

### Example 1: do fayde ke beech ek nuksaan

2, -3, 5 lo. Din 1 ke baad plain 2, used 4. Din 2 ke baad plain -1, used max(-6, -4, 1) = 1. Din 3 ke baad plain 5, used max(10, -1 + 10, 1 + 5) = 10. Jawab 10.

**Kyun ye example?** Isse dikhta hai ki used state nayi shuruaat se, plain state se, ya pehle wali used state se aa sakti hai.

### Brute force

Har hissa aur usme har banner wala din try karo. Har baar sum dobara nikaalna 100000 dino ke liye bahut slow hai.

### Optimal

Aaj par khatam hone wale hisse dekho. Bina banner ke best ya to sirf aaj hai, ya kal ke best plain hisse me aaj juda hua. Banner ke saath teen cases hain: sirf aaj double, kal ka plain hissa aur aaj double, ya kal ka used hissa aur aaj ek baar. `used` ko `plain` se pehle nikaalo, taaki use kal ki value dikhe. Jawab dono states ki ab tak ki sabse badi value hai.

## Code likho

Input padho, `bestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fair-stall-one-double-day-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: pehle best hissa chunkar uska sabse bada din double karna, ya nuksaan par bhi banner zabardasti lagana.

**Ek baar milne wali optional power doosri state ban jaati hai: abhi nahi lagayi, ya lag chuki.**
