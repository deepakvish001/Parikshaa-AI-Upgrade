## Samasya

**Chidiya ki chhupi aadaton ka andaaza tay rounds tak behtar karo, sab songs ko ek saath use karke.**

```text
Input           Output
1               -2.079442
2 2 2 1         0.500000 0.500000
0.5000 0.5000   0.200000 0.800000
0.5000 0.5000   0.200000 0.800000
0.5000 0.5000   0.666667 0.333333
0.8000 0.2000   0.111111 0.888889
0.2000 0.8000
2 0 1
1 1
```

Song 1 ka chance 0.25 hai aur song 2 ka 0.5, isliye history $\log 0.125$ hai. Mood 0 ki expected shuruaat 0.8 + 0.2 hai, do songs ka aadha.

## Samasya samjho

- Har row jodi hui ginti ka ek hi division hai, rows ka average kabhi nahi.
- History sirf badh sakti hai ya wahin reh sakti hai.

> **Note:** Pehla andaaza kharaab ho to ye ek chhoti choti par pahunchta hai. Log ise kai shuruaaton se chalate hain.

## Hal tak pahuncho

### Example 1: ek lamba aur ek chhota song

Maan lo moods pata hain. Lambe song mein mood 0 ke baad 10 mein se 9 baar wahi mood aata hai, chhote mein 1 mein se 0 baar. Jodkar ye 11 mein se 9 hai, yaani 0.818. 0.9 aur 0 ka average 0.45 hai, aur ek akele move ne jawab aadha hila diya.

**Kyun ye example?** Isse dikhta hai ki divide karne se pehle ginti kyun jodi jaati hai.

### Brute force

Moods ki sab lists banane mein har song aur round ke liye `S` ki power `n` lagta hai.

### Optimal

Moods pata hote to ye sirf ginti hoti. Jo pata nahi unhe unke chances se ginte hain, jo har song mein aage aur peeche ki chaal deti hai. Har song ke chances teen saajhi tables mein jodo: pehle minute, paas ke jode, suni awaazein. Phir har row ko uske apne sum se divide karo. Jodon ki table song se ek minute pehle khatam hoti hai, aur khoya minute kisi awaaz ke column mein nahi aata, isliye row sums dono rules khud sambhal lete hain.

## Code likho

Input padho, `learn_habits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds N S^2) for N minutes in all hai aur extra space O(n S + S M) hai.

Aam galti: Mood ke expected minutes se divide karna. Usme har song ka aakhri minute aur khoye minute bhi gine jaate hain, aur rows ka sum 1 nahi rehta.

**Chances se gino, har song jodo, ek baar divide karo.**
