## Samasya

**Memory matrix ko aisi matrix mein badlo jiski dishaon ki strength lagbhag barabar ho, aur use hi step banao.**

```text
Input             Output
1                 0.20800000 1.00000000 1.00000000
2 3 1 1 1 1 0.9   1.00000000 0.05600000 1.00000000
1 1 1
1 1 1
3 0 0
0 4 0
```

Gradient ki strengths 3 aur 4 hain. Norm ke baad wo 0.6 aur 0.8 hain, ek round ke baad 0.792 aur 0.944, yaani ek doosre ke kaafi paas.

## Samasya samjho

- Strengths matrix ki singular values hain.
- Rounds ki ginti tay hai, isliye kamzor dishayen ab bhi 1 se kaafi neeche ho sakti hain.
- Step ka size ab gradient ke size par nirbhar nahi hai.

> **Note:** Asli trainers yahi idea ek tune kiye hue polynomial aur kuch hi rounds ke saath lete hain, kyunki hardware matrix products sabse achhe karta hai.

## Hal tak pahuncho

### Example 1: 0.1 ki strength

Rounds se 0.1, 0.1495, 0.2226, 0.3284, 0.4748, 0.6587, 0.8452 milta hai. Shuru mein har round lagbhag 1.5 se guna karta hai; 1 ke paas wo dheema hokar thahar jaata hai.

**Kyun ye example?** Isse dikhta hai ki sau guna dheemi disha ko kai rounds chahiye, aur 1 thaharne ki jagah hai.

### Brute force

Matrix products saade loops se karo, ya har step mein saari dishayen dhoond kar strengths haath se badlo. Pehla dheema hai, doosra zaroorat se zyada kaam karta hai.

### Optimal

X X^T X mein right angle wali dishaon ke inner products gayab ho jaate hain, isliye wahi sum bachta hai jisme har strength ka cube hai. Yaani ek round 1.5 X - 0.5 X X^T X hai. Lambi matrix ke liye ise X (X^T X) se nikalo, jahan square 2 by 2 hai, aur chaudi ke liye (X X^T) X se. Memory waisi hi rehti hai.

## Code likho

Input padho, `equal_turns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · rounds · p q · min(p, q)) hai aur extra space O(p q) hai.

Aam galti: Hamesha X X^T se shuru karna. 5,000 rows par usme 25 million entries hain, jo har round mein dobara banti hain.

**Matrix ka odd polynomial uski strengths badalta hai aur dishaon ko waisa hi chhodta hai.**
