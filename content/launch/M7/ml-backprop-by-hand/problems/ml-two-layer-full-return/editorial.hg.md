## Samasya

**Ek batch par do-layer network chalao aur mean loss ke saath chaaron parameter arrays ka gradient return karo.**

```text
Input     Output
1         0.693147
2 2 3 2   0.250000 0.000000 0.500000
1 2       -0.750000 0.000000 -0.250000
2 -1      0.000000 0.000000 0.250000
1 -1 0    -0.500000 0.500000
1 0 -1    0.000000 0.000000
0 0 1     0.500000 -0.500000
1 0       0.000000 0.000000
2 0
2 1
0 3
0 1
```

Har row mein scores par gradient ek taraf chauthai upar aur ek taraf chauthai neeche hai. Unit 1 dono rows mein jaaga hai, unit 3 sirf row 2 mein, unit 2 kabhi nahi.

## Samasya samjho

- Har gradient ka shape apne array jaisa hai.
- Mean ek hi baar aata hai, scores par, aur baaki sab ke saath peeche behta hai.
- Jo unit kisi row mein soya hai, wo us row se kuch nahi seekhta.

> **Note:** `dW2` ko hidden outputs `H` chahiye, aur gate ko `Z`. Isliye jaate waqt dono sambhalne padte hain.

## Hal tak pahuncho

### Example 1: ek row, ek hidden unit

x = 2, `W1` = 1, `b1` = 0, `W2` = (1, 1), `b2` = (0, 0), y = 0 lo. Unit 2 deta hai aur scores 2 aur 2 hain, isliye hisse 0.5 hain. Scores par gradient (-0.5, 0.5) hai. `dW2` = (-1, 1). Unit par -0.5 + 0.5 = 0 pahunchta hai, isliye `dW1` 0 hai.

**Kyun ye example?** Isse dikhta hai ki jaage hue unit ko bhi 0 mil sakta hai jab do khinchav kat jaayein.

### Brute force

Har weight ki chhoti harkat ko alag se network mein aage le jao. Isme har weight ke liye network ka wahi pichhla hissa dohraya jaata hai.

### Optimal

Aage jao aur `Z` aur `H` rakho. Scores par gradient hisse hain, sahi tarah par minus 1, bata $n$. Doosri layer $H^\top dS$, column sums, aur units ke liye $dS\, W_2^\top$ deti hai. Gate $Z > 0$ se guna karo. Pehli layer wahi teen formulas `X` ke saath dohrati hai.

## Code likho

Input padho, `full_return` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · h · (d + k)) hai aur extra space O(n · (h + k)) hai.

Aam galti: Har layer mein $n$ se divide karna. Jo gradient aata hai uska mean pehle hi ho chuka hai, isliye pehli layer $n$ guna dheere seekhegi.

**Har dabbe ko sirf agle dabbe se lauti cheez aur jaate waqt dekhi cheez chahiye.**
