## Samasya

**Jaane hue matkon par chhota network shuru se train karo aur naye matkon ke liye batao ki wo chatkenge ya nahi, kam se kam 82 percent sahi.**

```text
Input            Output
1                1 0 1 0 1
3 12 6 5
952.7 7.46 1
1150.2 8.16 0
1150.2 22.86 1
946.6 21.38 0
971.1 7.51 1
1132.5 8.35 0
1130.5 23.08 1
967.9 21.17 0
958.3 6.92 1
1125.2 8.46 0
1130.0 21.40 1
951.0 23.10 0
950.5 8.92 1
1154.0 7.52 0
1137.4 23.25 1
955.0 22.96 0
962.9 8.30 1
1135.7 7.33 0
950.5 7.73
1132.7 8.85
1135.7 21.97
957.6 21.90
958.6 8.30
```

Labels chaar dheron ke hisaab se hain jinme aamne saamne ke kone ek jaise hain, aur network garam aur geele ya thande aur sookhe par 1 kehna seekhta hai.

## Samasya samjho

- Dono numbers ke size bahut alag hain; sabse pehle scaling hoti hai.
- Validation matke epoch chunte hain; un par kabhi train nahi hota.
- Kuch labels galat hain, isliye training matkon par 100 percent lakshya nahi hai.

> **Note:** Hamara program badi bhattiyon par lagbhag 90 percent ya zyada laata hai, seedhi line zyada se zyada lagbhag 76. Bar jaan boojh kar inke beech hai.

## Hal tak pahuncho

### Example 1: ek matke ki scaling

Training garmi 1000, 1050 aur 1100 ka mean 1050 aur spread 40.8 hai. 1100 wala matka 1.22 banta hai, 1000 wala naya matka -1.22. Weight 1 ho to `tanh` 0.84 aur -0.84 deta hai; bina scaling ke dono ke liye 1.

**Kyun ye example?** Jo do matke pehli layer ke baad same dikhte hain, unhe kabhi alag jawab nahi mil sakte.

### Brute force

Wahi loop plain Python mein, matka dar matka. 200 matkon par chalta hai, par poore batches ke arrays se bahut dheema hai.

### Optimal

Teeno sets ko training ke mean aur spread se scale karo (spread 0 ho to 1 lo). Random weights se shuru karo. Har epoch mein shuffle karo, aur har batch ke liye aage jao, $p - y$ ko layers se peeche le jao aur momentum ke saath step lo. Epoch ke baad validation loss naapo, best ho to weights copy karo, aur 50 epochs tak behtar na mile to ruk jao.

## Code likho

Input padho, `learn_and_tell` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(epochs * n * hidden) hai aur extra space O(n * hidden) hai.

Aam galti: Naye matkon ko unke apne mean se scale karna, ya bilkul na karna. Weights sirf training wali scale jaante hain.

**Formulas training ka aadha hissa hain; scaling, nazar rakhna aur best epoch bachana doosra aadha.**
