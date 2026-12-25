## Samasya

**Naamon ke circle ko bahut badi sankhya mein jagah jaldi kaise ghumayein?**

```text
Input              Output
3 5                asha
asha bina chitra   chitra
F                  asha
R 1                asha bina
F
D
F
```

Line asha, bina, chitra se shuru hoti hai. Aage ka ek turn aakhri wali chitra ko front par laata hai. Uske ghar jaane ke baad asha front par hai.

## Samasya samjho

- `R k` mein `k > 0` ho to naam peeche se front par aate hain.
- Line khaali ho sakti hai, tab `D` aur `R` kuch nahi karte.
- Har `F` ek naam print karta hai, aur ant mein poori line print hoti hai.

> **Note:** line ki length jitna ghumane se kuch nahi badalta, isliye sirf `k` modulo length matter karta hai.

## Hal tak pahuncho

### Example 1: chaar ki line ko ghumana

`a b c d` lo. 1 ka turn `d a b c` deta hai, kyunki aakhri wala front par aata hai. Wahan se -2 ka turn do front naam peeche bhejta hai: `b c d a`. 4 ka turn kuch nahi badalta. 9 ka turn 1 ke turn jaisa hai aur phir `a b c d` deta hai.

**Kyun ye example?** chaar chhote steps mein dono directions aur line se lamba turn aa jaata hai.

### Brute force

Ek baar mein ek nurse ko `abs(k)` baar khiskao. Jawab sahi hai, par ek command ek arab moves maang sakti hai, jo time mein kabhi poori nahi hoti.

### Optimal

`deque` dono siron se constant time mein hata aur jod sakta hai, aur `rotate(k)` ghumata hai. Wo pehle `k` ko length se chhota karta hai, isliye `k` ek arab ho to bhi naamon par zyada se zyada ek pass lagta hai. `popleft` front nurse ko ghar bhejta hai, `append` peeche jodta hai, aur `q[0]` front padhta hai.

## Code likho

Ek `DutyCircle` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: `rotate` ki direction andaaze se likhna; positive number daayein sire ko baayein sire par laata hai.

**Jo cheez gol ghoomti hai aur siron par log ghatte badhte hain, uske liye deque aur `rotate` socho.**
