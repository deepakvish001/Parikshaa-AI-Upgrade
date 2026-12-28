## Samasya

**Frozen features par linear classifier train karo aur unseen rows ki class batao, 100 mein se kam se kam 90 baar sahi.**

```text
Input         Output
2             0 1 0
6 3 2 2       0
1 5000
2 5100
3 5050
7 5020
8 5090
9 5060
0 0 0 1 1 1
2.5 5080
8.5 5010
1.5 5030
4 1 1 2
-3
-1
1
3
1 1 0 0
2
```

Doosra column bada hai par kuch nahi batata; pehle column mein class 0 lagbhag 2 par hai aur class 1 lagbhag 8 par.

## Samasya samjho

- Sirf bar ginta hai: jo bhi tareeka wahan pahunche, maana jaata hai.
- Columns ki units bahut alag hain, isliye kachche numbers har step ko bhatkate hain.
- Ek akeli unseen photo ka apna koi kaam ka mean ya phailav nahi hota.

> **Note:** Kamzor features par probe kitna bhi train ho, kamzor hi rehta hai. Yahi baat hai: wo frozen model ko naapta hai, line ko nahi.

## Hal tak pahuncho

### Example 1: saath hilne wale do columns

Class 0 ki rows (0, 1) aur (6, 7) hain, class 1 ki (1, 0) aur (7, 6). Class means (3, 4) aur (4, 3) hain, paas paas, jabki rows 0 se 7 tak phaili hain. Nayi row (7, 8) mein columns ka farq −1 hai, jaise class 0 mein, isliye jawab 0 hai.

**Kyun ye example?** Ye dikhata hai ki ulte sign wale weights ek zordaar saajhi harkat ko kaat sakte hain.

### Brute force

One-hot labels ke saamne least squares ko normal equations se hal karo. Chhote cases mein bar mil jaata hai, par plain Python mein saari rows ke products dheeme hain.

### Optimal

Training mean ghatao aur training phailav se bhaag do, phailav 0 ho to 1 se. Softmax regression zeros se shuru karo. Har step mein probabilities lo, one-hot labels ghatao, features se guna karo aur `n` se bhaag do. Saajhi harkat ek disha ko bahut dhalwan aur kaam wali ko sapaat banati hai, isliye step sabse dhalwan disha se chuno aur momentum jodo. 800 steps ke baad sabse bada score lo.

## Code likho

Input padho, `probe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s (n + m) D K) hai, jahan s steps ki ginti hai, aur extra space O((n + m) D) hai.

Aam galti: Unseen rows ko unke apne numbers se scale karna. Sab mein ek hi fasal ho to unka mean beech mein aa jaata hai aur fasal kho jaati hai.

**Scale aur line training rows par banao, phir kuch mat badlo.**
