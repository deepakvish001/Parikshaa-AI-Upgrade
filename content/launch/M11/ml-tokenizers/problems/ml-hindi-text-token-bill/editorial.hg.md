## Samasya

**Har script ke letters aur tokens ki ginti se tokens per letter, rupaye mein bill, aur pehli script ke bill ka kitna guna, ye nikalo.**

```text
Input                  Output
1                      0.250000 500.000000 1.000000
3 1 10 100000 250.00   0.500000 800.000000 1.600000
40                     1.842105 2000.000000 4.000000
44
38
10
22
70
```

Pehli script har baar 20 tokens ke paise deti hai aur teesri 80 ke, isliye bill 500 aur 2000 rupaye hain aur teesra number 4 hai.

## Samasya samjho

- Row ek script hai aur column ek notice.
- Wrapper har notice par lagta hai, khaali par bhi, par tokens per letter mein nahi aata.
- Teesra number bills ko compare karta hai, isliye wrapper uske andar hai.

> **Note:** Wrapper farq ka ek hissa chhupa deta hai. Sample 1 mein teesri script ke tokens pehli ke 7 guna hain, par bill sirf 4 guna.

## Hal tak pahuncho

### Example 1: do notices, wrapper 5

Letters 10 aur 30, tokens 20 aur 30. Tokens per letter 50 / 40 = 1.25. Paid tokens 50 + 2 · 5 = 60. 1000 baar bhejne par 60000 tokens, aur 100 rupaye per million par bill 6 rupaye.

**Kyun ye example?** Dono notices ke ratio 2 aur 1 hain. Unka average 1.5 hai, 1.25 nahi, isliye galat tareeka dikh jaata hai.

### Brute force

Har script ke har notice par jao aur teen running sums rakho. Ye sahi hai aur steps bhi utne hi hain, bas Python loops dheeme hain.

### Optimal

Dono tables ko axis 1 par jodo, har script ka ek number bachta hai. Pehle column ke liye sums ka bhaag do. Token sum mein `m` guna `extra` jodo, sends aur price se guna karo aur ek million se bhaag do. Bills ko pehle bill se bhaag do aur teeno columns ko saath rakho.

## Code likho

Input padho, `script_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k·m) hai aur extra space O(k) hai.

Aam galti: Poore set par wrapper ek hi baar jodna. Wo har notice ke saath jaata hai.

**Pehle jodo, bhaag sabse baad mein do, aur jo bhi bheja gaya uske paise gino.**
