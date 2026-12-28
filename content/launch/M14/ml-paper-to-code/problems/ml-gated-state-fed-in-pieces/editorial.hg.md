## Samasya

**Ek gated block chalao jiski memory apna step size khud chunti hai, aisi sequence par jo tukdon mein aati hai.**

```text
Input         Output
1             0.69314718 0.37045019 0.19798586
1 1 1 1 1 2   0.69314718 0.55567528 0.29697879
1 1
1 1
1
0
0 1 1
1
0
0
0
1
1
1
```

Step log 2 hai aur decay rate -1, isliye har row memory ko aadha karti hai. Wo 0.370450 hoti hai, phir 0.185225 + 0.370450 = 0.555675, aur doosra tukda ise isliye sahi nikalta hai ki pehle ne apni memory aage di.

## Samasya samjho

- Ek step size ek row aur ek channel ka hai; `B` aur `C` ek row ke hain aur saare channels ke kaam aate hain.
- Tail mein `silu` se pehle ki values hain, baad ki nahi.
- Skip term memory se nahi guzarta, par gate us par bhi lagta hai.

> **Note:** Step fixed ho to ye ek seedha linear filter hai. Step input se aata hai, isliye block kisi row ko lagbhag chhod sakta hai: 0 ke paas ka step memory rakhta hai aur kuch nahi likhta.

## Hal tak pahuncho

### Example 1: alag steps wali do rows

Rate -1, B = 1. Row 1 mein x = 2 aur step 0.5: memory 0.5 · 2 = 1 hai. Row 2 mein x = 3 aur step 0.1: wo 0.904837 · 1 + 0.1 · 3 = 1.204837 ho jaati hai. Input ka exact hold 0.3 ki jagah 0.095163 · 3 = 0.285488 likhta.

**Kyun ye example?** Isme decay aur simplified likhawat saath saath dikhte hain.

### Brute force

Har cell ko akele update karo: 3000 rows, 256 channels aur 32 cells se 25 million updates bante hain, har ek mein ek `exp`, plain Python mein bahut dheema.

### Optimal

Tail aur nayi rows ko jodo aur saari windows ek saath milao. Poore tukde ke steps, `B` aur `C` matrix products se lo. Recurrence time par chalti hai, isliye rows par ek loop rakho aur usme poori (E, N) memory update karo. Judi hui table ki aakhri K - 1 rows nayi tail hain; unhe lambai se gino, kyunki K 1 ho to slice `[-0:]` sab kuch rakh leta.

## Code likho

Input padho, `block` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L E (D + K + Q + N)) hai aur extra space O(L (D + E K) + E N) hai.

Aam galti: Nayi tail sirf naye tukde se kaatna. Tab ek row ka tukda apne se pehle ki rows kho deta hai.

**Streaming block ko test karne ke liye wahi sequence do tarah se kaato: outputs ek jaise hone chahiye.**
