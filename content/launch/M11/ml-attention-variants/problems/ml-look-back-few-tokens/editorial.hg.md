## Samasya

**Aisa attention nikaalo jisme har token khud ko aur `w - 1` pichhle tokens ko dekhe, aur saare jode store na hon.**

```text
Input     Output
1         3.000000
3 1 1 2   4.000000
0.00      7.000000
0.00
0.00
1.00
1.00
1.00
3.00
5.00
9.00
```

Scores barabar hon to har output aakhri do values ka mean hai: 3, phir 4, phir 7.

## Samasya samjho

- Softmax sirf window par chalta hai, isliye weights ka sum wahin 1 hai.
- Shuru ke tokens ki window chhoti hoti hai.
- Window text se lambi bhi ho sakti hai.

> **Note:** Layers ek ke upar ek rakhne se door ke shabd wapas aa jaate hain: 100 ki window wali 4 layers ke baad khabar lagbhag 400 tokens tak pahunch sakti hai.

## Hal tak pahuncho

### Example 1: saare scores barabar

`w = 3`, values 2, 4, 9, 1. Output 2 hai, phir (2 + 4) / 2 = 3, phir (2 + 4 + 9) / 3 = 5, phir (4 + 9 + 1) / 3 = 4.6667.

**Kyun ye example?** Teesra output pehli value ko ab bhi dekhta hai aur chautha nahi, isse window ka kinaara pakka ho jaata hai.

### Brute force

Poori table banao aur window ke bahar ka chhupao. 20000 tokens par ye 40 crore numbers hain, 3.2 GB, aur lagbhag sab phenk diye jaate hain.

### Optimal

Sirf patti store karo. Row `i`, column `b` mein token `i` ka token `i - b` ke saath score hai. Ek column `Q[b:]` aur `K[:n - b]` ko row dar row multiply karke milta hai. `w = 200` ho to ye 40 lakh numbers hain, 32 MB. Jahan token nahi hai wahan minus infinity rehta hai, isliye `exp` use 0 bana deta hai. Phir usi khiskaav se weighted values jodo.

## Code likho

Input padho, `look_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * w * (d + p)) hai aur extra space O(n * w) hai.

Aam galti: Khaali jagah mein score 0 bharna. `exp` ke baad 0 ka 1 ban jaata hai, isliye jo tokens hain hi nahi wo asli tokens ka weight le lete hain.

**Table ka shape kaam ke shape jaisa rakho: peeche ke har kadam ka ek column.**
