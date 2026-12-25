## Samasya

**Har dancer ko white ya red do taaki akele dancers aur alag rang wale padosiyon ki taaliyaan sabse zyada hon.**

```text
Input   Output
2 3     46
5 1 4
2 6 9
2 4 1
5 2 3
3 3
3 3
2 2 2
```

Best choice lagbhag chessboard hai, par neeche daayein wala dancer red ke 3 ki jagah white ke 9 leta hai. Contrast ke 5 jaate hain aur 6 milte hain.

## Samasya samjho

- Har dancer ke do numbers hain, har rang ke liye ek.
- Contrast bonus tabhi milta hai jab do side padosi alag hon.
- Rang chunne ki poori azaadi hai, costume ki koi limit nahi.

> **Note:** Ek ek dancer badalne se atak sakte ho: kabhi poore group ko saath badalna padta hai.

## Hal tak pahuncho

### Example 1: ek row me do dancers

Do dancers lo jinhe white 9 aur red 1 pasand hai, aur contrast bonus 10 hai. Dono white se 18 milta hai. Ek white aur ek red se 9 + 1 + 10 = 20, to ek red leta hai.

**Kyun ye example?** Isse dikhta hai ki bonus dancer ki pasand se bada ho sakta hai.

### Brute force

Saari 2^(r·c) colourings try karo. 30 by 30 chorus me 2^900 hain.

### Optimal

Pehle sab kuch gino aur jo jaata hai use ghatao. Dancer us rang ka number khota hai jo nahi liya. Cut "dono alag sides par hon to ye khoyo" sambhalta hai, par yahan bonus tab jaata hai jab rang same hon. Floor ko chessboard ki tarah rango aur black squares par white aur red ka matlab ulta karo. Padosi hamesha alag square colour par hote hain, to "alag costume" ka matlab ab "same side" hai. Source ko har dancer se pehle number ke saath aur dancer ko sink se doosre number ke saath jodo. Padosiyon ko dono taraf bonus ke saath jodo. Jawab saare numbers ka sum minus maximum flow hai.

## Code likho

Input padho, `mostApplause` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chorus-colours-that-clash-on-p-run]]

Time complexity one maximum flow on rc + 2 nodes hai aur extra space O(rc) hai.

Aam galti: swap kiye bina cut chalana. Wo same rang ko inaam deta hai, jo sawaal ka ulta hai.

**Jab cut ko inaam ulta chahiye, to chessboard ki ek side palat do.**
