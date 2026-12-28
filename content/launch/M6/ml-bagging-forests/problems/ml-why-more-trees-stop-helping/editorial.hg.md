## Samasya

**Ek jaisi had tak milte julte trees ke mean ka variance nikalo, uska floor, aur kam se kam kitne trees use goal tak laate hain.**

```text
Input         Output
4             40.000000 20.000000 8
100 20 4 30   40.000000 20.000000 -1
100 20 4 20   10.000000 0.000000 8
50 0 5 7      60.000000 60.000000 -1
60 100 9 59
```

Variance 100 aur correlation 20 percent ho to chaar trees 40 dete hain aur floor 20 hai. Goal 30 ke liye aath trees chahiye; goal 20 tak pahuncha nahi ja sakta.

## Samasya samjho

- `r` percent mein hai, isliye do trees ka covariance `r · v / 100` hai.
- Floor ke paas aate hain par pahunchte nahi, jab tak ek hi tree pehle se wahan na ho.
- Jab saare trees poori tarah sehmat hon, to aur trees se kuch nahi badalta.

> **Note:** Isi liye random forest har split par sirf kuch features dekhta hai. Zyada trees variance ka ek hissa ghatate hain, kam milte julte trees doosra hissa.

## Hal tak pahuncho

### Example 1: teen milte julte trees

Variance 90, correlation 40 percent, goal 50. Do alag trees ke pair ka covariance 36 hai. Teen trees: 3 · 90 + 6 · 36 = 486, 9 se divide karke 54. Chaar trees: 4 · 90 + 12 · 36 = 792, 16 se divide karke 49.5. Yaani chaar chahiye, aur floor 36 hai.

**Kyun ye example?** Pairs ko haath se ginne par dikhta hai ki formula ke dono hisse kahan se aate hain.

### Brute force

1, 2, 3 trees aur aage aazmate jao jab tak goal na mile. Ek hi forest ka jawab ek billion se zyada ho sakta hai, isliye ye time par khatam nahi hota.

### Optimal

`B` trees mein `B` pairs tree ke apne saath hain aur `B(B − 1)` baaki. `B · B` se divide karo to `r·v/100` plus `(100 − r)·v / (100·B)` bachta hai. Pehla hissa floor hai. Goal tab milta hai jab `B` kam se kam `(100 − r)·v` divided by `100·goal − r·v` ho: poore numbers hain, isliye exact upar round karo. Agar jisse divide karna hai wo positive nahi, to sirf wo akela tree kaam aata hai jo pehle se goal par hai.

## Code likho

Input padho, `enough_trees` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Division fractions mein karna. Theek 8 ka result 8.000000000000002 ban kar 9 ho sakta hai.

**Zyada trees wo shor hatate hain jo har tree ka apna hai, wo kabhi nahi jo sab mein saajha hai.**
