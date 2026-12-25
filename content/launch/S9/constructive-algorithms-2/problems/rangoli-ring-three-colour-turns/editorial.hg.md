## Samasya

**Ring ki khaali petals aise rango ki forward minus backward steps theek d ho.**

```text
Input    Output
6 0      RYGYGY
R..Y..
```

Rang `RYGYGY` dono fixed petals rakhte hain. Iske chhe steps me teen forward aur teen backward hain, to score 0 hai.

## Samasya samjho

- Step ya forward hai ya backward, flat kabhi nahi, kyunki chhoone wali petals alag hain.
- Score saare `n` chhoone wale jode ginta hai, petal `n` aur petal `1` wala bhi.
- Jo string pehle se bhari hai use bas check karna hai.

> **Note:** Do fixed petals jo chhooti hain aur same rang ki hain, jawab `-1` kar deti hain.

## Hal tak pahuncho

### Example 1: paanch steps ka ek stretch

Ek stretch `R` se `Y` tak 5 steps me jaata hai. Sum odd hona chahiye, aur 3 se bhaag dene par 1 jaisa remainder de. -5 se 5 tak aise sum sirf -5 aur 1 hain. Dono 6 door hain.

**Kyun ye example?** Isse dikhta hai ki sahi parity wala har sum bhi possible nahi hota.

### Brute force

Har khaali petal ke liye har rang try karo. Ye 3 ki power 100000 tak strings hain.

### Optimal

Step ko `+1` ya `-1` likho. Ring ko fixed petals par kaato. `L` steps ka stretch `-L` se `L` tak wahi sum le sakta hai jinki parity `L` jaisi ho aur jo rang ke badlav se mod 3 me mile. Ye 6 door wali seedhi (ladder) hai. Har stretch ko sabse neeche rakho. Baaki `d - total` non-negative ho, 6 ka multiple ho aur khaali oonchai se zyada na ho. Stretches ek ek karke badhao. Stretch ke andar saare forward steps pehle likho. Koi fixed petal na ho to petal 1 khud rango, kyunki saare rang ghumane se score nahi badalta.

## Code likho

Input padho, `paintRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rangoli-ring-three-colour-turn-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har stretch ko zaroorat ke sabse paas wala sum dena, bina ye dekhe ki baad wale stretches majboori me kya lenge.

**Jab choices same gap wali alag ladders hon, to total bhi ladder hai, neeche se bharo.**
