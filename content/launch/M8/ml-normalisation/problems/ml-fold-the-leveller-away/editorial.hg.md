## Samasya

**Ek aisa convolution dhundo jo ek levelling layer, ek grouped convolution aur ek aur levelling layer ka kaam kare.**

```text
Input                Output
2                    10.5000000 4.5000000 4.0000000 -2.0000000
1 1 1 1 2 1 0 0.01   2.0000000 -2.0000000 2.0000000
2.0 -1.0             14.0000000 2.0000000 3.0000000
3.0
1.0
3.99
4.0
0.5
2.0 1.0
2 2 2 1 1 0 1 0.01
2.0
3.0
1.0 0.0
0.99 3.99
1.0 2.0
0.0 1.0
0.0 1.0
0.99 0.99
1.0 1.0
0.0 0.0
2.0
4.0
```

Case 1 mein aakhri layer 1 ghata kar output ko double karti hai. Weights (2, -1) se (4, -2) bante hain aur bias 3 se 4.5; window (2, 1) se 8 - 2 + 4.5 = 10.5 milta hai.

## Samasya samjho

- Stored numbers ke saath koi layer ab batch ko nahi dekhti.
- Gayab bias 0 hai, par naya bias aksar 0 nahi hota.
- Group tay karta hai ki output channel kaunse input channels padhta hai.

> **Note:** Zero padding hoti to pehle wali layer aise fold nahi hoti: border par zeros levelling ke baad aate, aur wahan uska constant gayab hota.

## Hal tak pahuncho

### Example 1: ek channel, do jagah ki window

Pehle: x + 3. Convolution: weights 2 aur 5, bias nahi. Baad mein: 10 se guna, plus 1. x = (1, 1) par chain 4 aur 4 deti hai, phir 28, phir 281. Fold karke: weights 20 aur 50, bias 10 · 3 · 7 + 1 = 211. Aur 20 + 50 + 211 = 281.

**Kyun ye example?** Isme constant 3 weights ke sum 7 se guzarta hua dikhta hai.

### Brute force

Chain ko probe karo. Zeros ki window se bias milta hai, akele 1 wali window se ek weight. Har probe saari layers chalata hai, isliye kharch weights ki ginti ka square hai.

### Optimal

Dono layers ko factor aur constant ki tarah likho. Pehli layer ke factors weights ko input channel ke hisaab se guna karte hain, aur uske constants, window par jode gaye weights se guna hokar, bias mein judte hain. Aakhri layer ka factor weights aur bias ko output channel ke hisaab se guna karta hai. Groups sirf ye tay karte hain ki har column kaunsa input channel hai.

## Code likho

Input padho, `fold_layers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(P) for P weights hai aur extra space O(P) hai.

Aam galti: Purane bias ko na kheenchna, ya har group ke liye group 0 ke input channels padhna.

**Seedhi line wale steps ki chain ek hi seedhi line wala step hai; constants ko saath lekar chalo.**
