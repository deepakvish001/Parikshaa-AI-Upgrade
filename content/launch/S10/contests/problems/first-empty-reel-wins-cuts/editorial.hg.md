## Samasya

**Wo pehle cuts gino jinse pehli crew ki jeet pakki ho jaye.**

```text
Input       Output
5 3         5
7 7 6 7 6
```

Paanchon reels 3 se lambi hain, to values lambai mod 4 hain: 3, 3, 2, 3 aur 2. Unka XOR 3 hai. Har reel us value par ja sakti hai jisse XOR zero ho.

## Samasya samjho

- Reel khaali karte hi jeet, isliye zyada se zyada `k` metre wali reel muft ki jeet hai.
- Cut ek reel aur ek lambai ki jodi hai.
- Lambaiyan table ke liye bahut badi hain.

> **Note:** "Aakhri move jeetta hai" wala aam niyam yahan poore dher par nahi lagta.

## Hal tak pahuncho

### Example 1: badhti hui value

k = 3 aur reels 6 aur 9 lo. Values 2 aur 1 hain, XOR 3. Pehli reel 1 metre kaat kar 2 se 1 par ja sakti hai. Doosri ko 1 se 2 par jaana hai: 3 metre kaato, 6 bachega, jo abhi bhi 3 se lamba hai. To dono chalte hain.

**Kyun ye example?** Isse dikhta hai ki value upar bhi ja sakti hai.

### Brute force

Game ki saari positions search karo aur yaad rakho kaun jeetta hai. Ek billion tak lambai par ye namumkin hai.

### Optimal

Agar kisi reel me zyada se zyada `k` metre hain, to unme se ek khaali karo. Koi bhi doosra cut rival ke liye chhoti reel chhodta hai, isliye jawab chhoti reels ki ginti hai. Agar saari reels lambi hain, to chhoti reel chhodne wala cut haarta hai. To koi aisa nahi karta, aur har reel asal me `a - k - 1` metre par 1 se `k` uthane wala game hai. Uski Grundy value `a mod (k + 1)` hai. Reel se jeet milti hai jab target `value XOR total` uski value se chhota ho, ya zyada se zyada `k` ho aur reel me kam se kam `2k + 2` metre hon.

## Code likho

Input padho, `winningCuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:first-empty-reel-wins-cuts-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Nim ki tarah sirf current value se chhote target ginna.

**Pehle poochho ki kaunse moves koi khiladi nahi karega, phir game jaana-pehchana ban jaata hai.**
