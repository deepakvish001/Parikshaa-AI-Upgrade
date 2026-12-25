## Samasya

**Chart ke wo columns gino jinme koi zero nahi hai.**

```text
Input    Output
2 3      2
5 0 12
8 30 1
```

Columns (5, 8), (0, 30) aur (12, 1) hain. Beech wale me 0 hai, to 2 din geele hain.

## Samasya samjho

- Row ek gaon hai aur column ek din.
- Din ko reject karne ke liye 0 mm wala ek gaon kaafi hai.
- Barish 0 se upar ho to kitni hai, isse fark nahi padta.

> **Note:** Loop ka kram aam kram se ulta hai: bahar columns, andar rows.

## Hal tak pahuncho

### Example 1: teen gaon aur do din

Rows (2, 9), (4, 0) aur (1, 3) hain. Din 1 me 2, 4 aur 1 hain, sab positive, to gina jaata hai. Din 2 me 9, 0 aur 3 hain, to nahi. Jawab 1 hai.

**Kyun ye example?** Sookha gaon beech me hai, to sirf pehla ya aakhri gaon check karna fail hota hai.

### Brute force

Har column ko list me copy karo aur dekho ki sabse chhoti value 0 se upar hai. Time utna hi hai, lists extra memory hain.

### Optimal

Har column ke liye flag true rakho. Saari rows dekho aur 0 milne par flag false karo. Flag abhi bhi true ho to 1 jodo.

## Code likho

Input padho, `wetDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rain-in-every-village-days-run]]

Time complexity O(r · c) hai aur extra space O(1) hai.

Aam galti: flag ko column loop ke bahar ek hi baar banana, jisse ek sookha din baad ke saare din bigaad deta hai.

**Column ki har row ke baare me poochhna ho to pehle column fix karo.**
