Sitapur ka post office har parcel ke liye `n` digits ka ek secret code deta hai. Code phone keypad par type hota hai:

```
1 2 3
4 5 6
7 8 9
  0
```

Code kisi bhi digit se shuru ho sakta hai. Har agla digit pichhle digit se ek **L-shaped jump** se milna chahiye, chess ke ghode jaisa: 2 keys upar, neeche, left ya right, phir 1 key side me. Jump kisi digit par hi girna chahiye. `0` ke bagal wale khaali kone keys nahi hain.

**Theek `n` digits ke alag-alag codes gino.** Ginti bahut badi ho sakti hai, isliye use modulo `1000000007` me lautao.

Function `countCodes(n)` likho (Python aur C me: `count_codes`).
