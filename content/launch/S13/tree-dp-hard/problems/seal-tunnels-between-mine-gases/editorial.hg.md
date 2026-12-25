## Samasya

**Sabse kam kharch me tunnels seal karo taaki do alag gases kabhi na milein.**

```text
Input         Output
6             5
0 0 0 1 2 1
1 3
1 4
2 2
2 6
3 5
```

Chambers 2 aur 5 me gas 2 rehti hai, aur baaki me gas 1. Tunnels 4-2 aur 2-1, 2 + 3 = 5 me seal hoti hain.

## Samasya samjho

- Maano har chamber me ek gas hai. Jab tunnel ke dono siron par alag gas ho tab wo seal hoti hai.
- Jis chamber me gas leak hoti hai usme wahi gas hogi. Baaki chun sakte hain.

> **Note:** Kisi chamber par gas ki **bachat** matlab wo us gas se kitni sasti hai jo neeche kahin nahi hai.

## Hal tak pahuncho

### Example 1: kaati hui badhat

Ek chamber par gas 1, 9 bachati hai aur gas 2, 5. Upar ki tunnel ka kharch 6 hai. Parent use hamesha 6 me seal kar sakta hai, to koi gas 6 se zyada aage nahi ho sakti. Bachat 6 aur 2 ho jaati hai.

**Kyun ye example?** Gas 2 table me rehti hai, aur ab bhi 4 peeche hai. Upar jaakar wo jeet sakti hai.

### Brute force

40000 chambers me tunnels ke 2^39999 sets hain. Har chamber par har gas wala seedha DP bhi 1.6 billion cells maangta hai.

### Optimal

Children ki bachat gas ke hisaab se jodo. Khaali chamber sabse badi bachat T leta hai; leak wala apni gas ki bachat leta hai aur upar sirf wahi gas bhejta hai, bachat w ke saath. Pehle har child ki bheji hui sabse badi bachat ko kharch maano, phir is chamber ki gas jitna bachati hai utna ghatao. T agar w se zyada ho to har bachat T - w se girao, par 0 se neeche nahi. Har table ka ek offset ye O(1) me karta hai, aur bachat ko 0 se tabhi milaya jaata hai jab use chhua jaye. Chhoti table ko badi me daalo.

## Code likho

Input padho, `leastSealing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:seal-tunnels-between-mine-gase-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: bachat ko 0 se neeche jaane dena. Jo gas upar phir aati hai wo 0 se shuru hoti hai.

**Upar ye bhejo ki har choice kitni aage hai, par edge ke kharch se zyada kabhi nahi.**
