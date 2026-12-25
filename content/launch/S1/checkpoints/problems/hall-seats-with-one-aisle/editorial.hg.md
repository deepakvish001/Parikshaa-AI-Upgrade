## Samasya

**r rows aur c jagah banao, jagah k par raasta.**

```text
Input   Output
2 4 2   #.##
        #.##
```

2 rows, 4 jagah aur k = 2 ho to har row ek hash, ek dot aur do hash hai.

## Samasya samjho

- `r` rows ki ginti hai aur `c` har row ki jagahein.
- `k` baayein se ginta hai aur 1 se shuru hota hai.
- Row ke andar koi space print nahi hota.

> **Note:** Raasta ek column hai, isliye saari rows me usi jagah par hai.

## Hal tak pahuncho

### Example 1: ek chhota hall

2 rows, 3 jagah aur k = 3 lo. Row 1 jagah 1 ke liye hash, jagah 2 ke liye hash aur jagah 3 ke liye dot print karti hai, phir line khatam. Row 2 bhi yahi karti hai, to dono rows ek jaisi hain.

**Kyun ye example?** Isme dikhta hai ki andar wala loop har row me phir jagah 1 se shuru hota hai.

### Brute force

Ek row list ki tarah banao, ek character badlo, aur wahi row r baar print karo. Ye chhota hai, par learner andar wala loop chhod deta hai.

### Optimal

r baar chalne wala bahar ka loop likho. Uske andar jagah number 1 se c tak chalao. Number k ke barabar ho to dot, warna hash print karo, bina newline ke. Andar wale loop ke baad newline print karo. Kul kaam zyada se zyada 400 characters ka hai.

## Code likho

Input padho, `hallPlan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hall-seats-with-one-aisle-run]]

Time complexity O(r · c) hai aur extra space O(1) hai.

Aam galti: newline andar wale loop ke andar rakhna, tab har kursi alag line par aati hai.

**Andar wala loop ek row banata hai, bahar wala use dohraata hai.**
