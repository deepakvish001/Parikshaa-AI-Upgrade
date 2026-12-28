## Samasya

**Har layer ke parameters, unka total, wo kitne bytes bharte hain, aur ek batch ke multiply-adds gino.**

```text
Input     Output
2         16 8
2 32 10   24 96 200
3 4 2     3 3
1 0       6 3 5
2 4 1
2 1 3
1 0
```

Pehle network mein 16 + 8 = 24 parameters hain. 32 bits wale ye 24 · 4 = 96 bytes bharte hain, aur 10 rows mein 10 · 20 = 200 multiply-adds lagte hain.

## Samasya samjho

- Weights ek table hain jisme har input ki ek row aur har neuron ka ek column hai.
- Bias, agar hai, to har neuron ka ek number hai.
- Rows ki ginti kaam badalti hai, parameters kabhi nahi.

> **Note:** Yahi chhota hisaab batata hai ki model tumhare phone mein aayega ya nahi. Bits aadhe karo to bytes aadhe hote hain, parameters utne hi rehte hain.

## Hal tak pahuncho

### Example 1: aadhe bytes wali do layers

Sizes 5, 1, 1, bina bias ke, 4 bits. Layers mein 5 aur 1 parameters hain, kul 6: 24 bits yaani 3 bytes. Har layer ko pehle round karte to 3 + 1 = 4 bytes aate.

**Kyun ye example?** Dono layers ki ginti odd hai, isliye har layer par round karna turant pakda jaata hai.

### Brute force

Har weight aur har bias ko har row ke liye ek ek gino. Das lakh se das lakh wali layer mein 10^12 weights hain, isliye ye kabhi khatam nahi hoga.

### Optimal

`a` rows aur `c` columns ki table mein `a * c` numbers hain; bias ke liye `c` jodo. Layers ka sum lo, total ko `bits` se multiply karo, aur 8 se divide karne se pehle 7 jod kar ek baar upar round karo. Ek row mein har weight ek baar lagta hai, isliye batch ki cost `n` guna saare weights hai.

## Code likho

Input padho, `count_knobs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: Aakhri product NumPy integer se karwana. Wo 2^63 ke paar ja sakta hai aur bina ruke galat number ban jaata hai. Python ke apne integers zaroorat ke hisaab se badhte hain.

**Parameters sirf sizes se aate hain; kaam rows par bhi nirbhar hai.**
