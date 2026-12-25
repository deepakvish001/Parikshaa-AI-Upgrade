## Samasya

**Ek doosre ko dhakelne wali cranes simulate karo aur batao ki di gayi crane kitna chali.**

```text
Input      Output
3 5 2 20   3
0 5 10     12
1 1 6      6
2 2
1 3 4
2 1
2 3
```

Crane 1, 6 par jaakar crane 2 ko 8 par le jaati hai. Baad me crane 3, 4 par aakar sabko baayen dhakelti hai, to crane 1 ne 12 aur crane 3 ne 6 doori tay ki.

## Samasya samjho

- Dhakka crane ko bas utna hilata hai jitna gap ko chahiye.
- Crane i ka target `(i-1)g` se `L - (n-i)g` ke bahar nahi ja sakta.
- Odometer har safar jodta hai, dono directions ka.

> **Note:** `b[i] = p[i] - (i-1)g` lene par rule `b[i] ≤ b[i+1]` ban jaata hai, saari values 0 se `L - (n-1)g` tak.

## Hal tak pahuncho

### Example 1: shifted values me ek dhakka

Gap 3 aur positions 0, 3, 10 lo. Shifted values 0, 0, 4 hain. Crane 1 ko 6 par le jaane se pehli do values 6 hoti hain, aur teesri bhi, kyunki 4, 6 se chhota hai. Par agar rail limit 5 hai, to teeno 5 ban jaati hain.

**Kyun ye example?** Clamp aur nigli gayi run dono dikhte hain.

### Brute force

Har command par cranes ko ek ek karke dhakelo. 30000 cranes aur 30000 commands par lagbhag 900 million steps hote hain.

### Optimal

Shift ke baad crane i ko value y par le jaana padosiyon ki ek run ko y banata hai: daayen y se chhoti saari values, baayen y se badi saari. Cranes ko barabar value ki runs me ordered structure me rakho. Ek move zyada se zyada ek run todta hai aur phir nigli hui har run hata deta hai, to saari commands ka kaam n + q ke linear hai. Run hataate waqt uski har crane ki y tak doori same hai, to use Fenwick tree me us index range par jodo. Query ek point padhti hai.

## Code likho

Input padho, `railCranes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:gantry-cranes-on-one-rail-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: x ko sirf rail tak clamp karna, ya odometer 32 bits me rakhna.

**Pehle fixed gaps hatao; phir dhakka barabar values ka merge ban jaata hai.**
