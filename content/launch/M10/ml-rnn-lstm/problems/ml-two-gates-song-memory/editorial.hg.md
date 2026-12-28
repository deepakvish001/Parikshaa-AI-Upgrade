## Samasya

**Gate wali cell ko gaane ki har line par chalao, aur uski aakhri state aur update gate average mein kitna khula tha, dono return karo.**

```text
Input     Output
1         0.842676 0.500000
1 1 1 1
1.0
0.8
0.0
0.0
1.0
0.0
0.0
1.0
0.0
0.0
0.0
```

Dono gates aadhe khule hain, isliye jawab purane 0.8 aur candidate 0.885352 ke theek beech mein hai.

## Samasya samjho

- Weights update, reset, candidate ke kram mein rakhe hain.
- Dono gates purani state ko reset gate ke chhoone se pehle dekhte hain.
- Mean time par bhi hai aur `k` jagahon par bhi.

> **Note:** Update gate 0 ke paas rahe to state step dar step copy hoti jaati hai. Isi tarah ek zordaar word kai kamzor words ke baad bhi bacha rehta hai.

## Hal tak pahuncho

### Example 1: lagbhag band gate

Maano purani state 0.9 hai, candidate -0.5 aur update gate 0.1. Nayi state 0.9 guna 0.9 plus 0.1 guna -0.5 hai, yaani 0.81 - 0.05 = 0.76. Doosri convention se ye 0.09 - 0.45 = -0.36 hoti.

**Kyun ye example?** Ek chhoti gate value se dono conventions ulta mood deti hain, isliye gadbad turant dikh jaati hai.

### Brute force

Har line ko akele follow karo aur har number loops se nikalo. Sahi hai, par 40 numbers wali 400 lines ke liye Python mein bahut dheema.

### Optimal

Loop sirf time par chalao. Sab lines ke liye ek saath dono gates banao, purani state ko reset gate se guna karo, candidate banao, aur milao. Update gate ke row means jodte jao aur `T` se divide karo. Sigmoid ke input ko limit karo, kyunki 1000 ka `exp` infinity hai.

## Code likho

Input padho, `song_memory` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n T k (d + k)) hai aur extra space O(n k) hai.

Aam galti: Reset gate ko `U` ke product ke baad lagana. Tab wo mile hue numbers ko scale karta hai, memories ko nahi.

**Reset tay karta hai ki candidate kya dekhega; update tay karta hai ki kya bachega.**
