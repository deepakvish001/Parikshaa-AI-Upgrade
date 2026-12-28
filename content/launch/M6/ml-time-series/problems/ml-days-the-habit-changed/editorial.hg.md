## Samasya

**Dinon ko aadaton mein kaato taaki aadaton ke andar ka bikhraav plus cuts ka price sabse kam ho.**

```text
Input         Output
2             0 3
6 10 1        10.6666667
2 2 2 8 8 9   0
6 10 4        60.8333333
2 2 2 8 8 9
```

10 ka ek cut bikhraav ko 60.83 se 2/3 tak le aata hai, isliye total 10.67 hai. Case 2 mein 4 din ke niyam se sirf ek aadat bachti hai.

## Samasya samjho

- Cut tabhi faayde ka hai jab wo bikhraav ko `price` se zyada ghataye.
- `stay` us ek ajeeb din se bachata hai jo warna apni alag aadat ban jaata.
- Jawab exact hai, achha andaza nahi.

> **Note:** Ek din ke aam bikhraav jitna price bahut zyada cuts lagata hai. Asal mein log kai price aazmate hain aur dekhte hain ki cuts ki ginti kaise girti hai.

## Hal tak pahuncho

### Example 1: chhoti lehar wale chhe din

Pages 1, 1, 7, 7, 1, 1, price 30 aur stay 1. Bina cut: mean 3 hai aur total 4 guna 4 plus 2 guna 16 = 48. Din 1 ke baad ek cut se 1, 1 aur 7, 7, 1, 1 bachte hain, bikhraav 36, isliye 66. Do cuts mein bikhraav 0 aur kharch 60 hai. Jawab ek aadat hai, 48 ke saath. Price 20 ho to do cuts 40 ke hain aur jeette hain, par ek cut 56 ka hai aur 48 se haarta hai.

**Kyun ye example?** Price 20 par har akela cut bura lagta hai, phir bhi do cuts saath mein sabse achhe hain.

### Brute force

Cuts ke saare set aazmao. Chhe dinon mein 32 hain, par 10,000 dinon mein itne ki koi gin nahi sakta.

### Optimal

Aakhri aadat tay karo. Usse pehle ke din apne sabse achhe tareeke se kate hone chahiye, isliye `best[e]` ko sirf `best` ki pehle ki values chahiye. Tukde ka bikhraav uske squares ka sum minus uske sum ka square divided by lambai hai, aur running sums dono ko saare starts ke liye ek saath dete hain. Isse `n` array operations bante hain. Rakhe hue starts ant se shuru tak plan dete hain.

## Code likho

Input padho, `habit_starts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: Sabse achhi ek jagah par kaatna aur phir aadhon ke andar wahi karna. Isse wo do cuts kabhi nahi dikhte jo sirf saath mein faayda dete hain.

**Poocho ki aakhri tukda kahan shuru hota hai, baaki kaam pehle ke jawab kar denge.**
