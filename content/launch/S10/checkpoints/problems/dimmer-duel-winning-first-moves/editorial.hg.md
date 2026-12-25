## Samasya

**Aise pehle moves gino jo doosre player ko haarne wali position me chhodte hain.**

```text
Input     Output
4         3
4 6 9 5
```

Sample 1 me values 2, 3, 2 aur 1 hain aur unka XOR 2 hai, to teen dimmers par chahi hui value wala level pahunch me hai.

## Samasya samjho

- Har dimmer apna alag chhota game hai.
- Chalne wala tabhi haarta hai jab saari Grundy values ka XOR 0 ho.
- Levels itne bade hain ki koi table nahi ban sakti.

> **Note:** Winning move ek dimmer ko aise level par laata hai jiski value purani value XOR total ho. Ye value purani se badi bhi ho sakti hai.

## Hal tak pahuncho

### Example 1: ek move jo value badhata hai

Levels 3 aur 12 lo. Values g(3) = g(1) = 0 aur g(12) = 6 hain, to total 6 hai. Dimmer 3 ko value 6 chahiye, par wo sirf 2 par ja sakta hai, to kuch nahi. Dimmer 12 ko value 0 chahiye. Value 0 wale levels 1, 3, 7, 15 hain, aur 6 se 11 ke beech sirf 7 hai. Isliye akela winning move 12 se 7 hai.

**Kyun ye example?** Ye dikhata hai ki ek value wale levels door door hain aur aasani se gine jaate hain.

### Brute force

Sabse bade level tak mex se Grundy values nikalo aur har move try karo. 10^18 tak ke levels par ye namumkin hai.

### Optimal

Chhoti values print karke dikhta hai ki even x ke liye g(x) = x/2 aur odd x ke liye g(x) = g((x-1)/2). To value h wale levels 2h, phir 4h+1, 8h+3 waghera hain: har ek pichhle ke double se ek zyada. 1 jodo to ye (2h+1) guna do ki power ban jaate hain. Allowed naye levels plus 1, x - x//2 + 1 se x tak hain, jo itni patli range hai ki do nahi aa sakte. 2h+1 se shuru karo, neeche wale end tak double karo, aur x se upar na ho to gino.

## Code likho

Input padho, `winningMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dimmer-duel-winning-first-move-run]]

Time complexity O(n log A) hai aur extra space O(1) besides the input hai.

Aam galti: plain Nim ki tarah sirf chhoti Grundy value wale moves ginna.

**Values ka pattern dhundho, phir poochho ki di hui value kin positions ki hai.**
