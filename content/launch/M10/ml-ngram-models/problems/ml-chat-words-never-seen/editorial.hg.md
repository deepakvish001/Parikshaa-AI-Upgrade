## Samasya

**Har cut ke liye ek-shabd wale model ko do baar score do: ek baar use sirf "unknown" kehne do, ek baar shabd ka naam batwao.**

```text
Input               Output
1                   3.317617 1.000000
6 9 7 2             7.325892 6.000000
0 0 0 0 1 1 1 2 3
0 1 0 2 3 4 5
2 5
```

Cut 5 par list khaali hai. Har shabd `<unk>` hai, probability 1, isliye plain score 1 hai. Fair score 6 hai, andhe andaaze se behtar nahi.

## Samasya samjho

- Jo shabd theek `cut` baar aaya wo rakha jaata hai.
- $c_{unk}$ text ke shabdon ko repeat ke saath ginta hai, alag shabdon ko nahi.
- $W - K$ mein wo shabd bhi hain jo kisi chat mein abhi tak nahi aaye.

> **Note:** Do plain scores tabhi milaye ja sakte hain jab dono models ki shabdon ki list ek ho. Fair score kisi bhi cut ke liye milaya ja sakta hai.

## Hal tak pahuncho

### Example 1: ek chhoti bhasha

`W = 5`, train `0 0 0 1`, test `0 4`, cut 2. Shabd 0 rakha gaya, to $K = 1$ aur $c_{unk} = 1$. Neeche $4 + 1 + 1 = 6$ hai. Shabd 0 ko 4/6 aur `<unk>` ko 2/6. Plain: $1 / \sqrt{8/36}$, lagbhag 2.12. Chaar shabd bahar hain, isliye shabd 4 ko 2/24 milta hai, aur fair score lagbhag 4.24 hai.

**Kyun ye example?** Ek jaana aur ek anjaana shabd dikhate hain ki dono scores kahan alag hote hain.

### Brute force

Har cut ke liye list dobara banao aur saare test shabdon par loop chalao. 50 cuts par ye lagbhag 10 million dheeme steps hain.

### Optimal

`train` ko ek baar gino aur har test shabd ka count ek baar dekho. Ek cut ke liye counts ko usse milao: isse $K$, $c_{unk}$ aur bahar wale test shabd milte hain. Surprise ka mean lo. Fair mein bahar wale shabdon ka share guna $\ln(W - K)$ judta hai.

## Code likho

Input padho, `unknown_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N + q * (W + M)) hai aur extra space O(W + M) hai.

Aam galti: `<unk>` ko sirf test mein dikhe unknown shabdon mein baantna. Model unhe pehle se nahi jaan sakta.

**Agar model kam bol kar behtar score paata hai, to usse shabd bulwao.**
