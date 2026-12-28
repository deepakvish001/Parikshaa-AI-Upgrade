## Samasya

**Har class ke boxes ko ek ek karke tay karo, sabse mazboot pehle, aur tay hue box se overlap karne walon ko hatao ya halka karo.**

```text
Input                Output
2                    0.000000 0.900000 0.700000 0.600000
4 hard 0.5 0.5 0.3   0.900000 0.000000 0.560516
0 0 4 2 0.8000 1
1 0 5 2 0.9000 1
1 0 5 2 0.7000 2
3 0 7 2 0.6000 1
3 soft 0.5 0.5 0.2
0 0 4 2 0.9000 0
0 0 4 2 0.8000 0
2 0 6 2 0.7000 0
```

0.9 wala box pehle box ke saath 10 mein se 6 unit share karta hai, isliye IoU 0.6 hai aur pehla box hat jaata hai. Aakhri ke saath ye 12 mein se 4 hai, line se kam.

## Samasya samjho

- Jawab input ke kram mein hai, hate hue box ke liye 0.
- Hata hua box kisi aur ko nahi hataata.
- Classes ek doosre ko nahi dekhti.

> **Note:** Bheed wale lot mein do asli cars photo mein aadhi overlap ho sakti hain. Sakht line unmein se ek ko kho deti hai; halka karna sirf score ghatata hai.

## Hal tak pahuncho

### Example 1: ek line mein teen box

Scores 0.9, 0.8 aur 0.5, sigma 0.5. Pehla tay hua. Doosre ka overlap 0.7 hai, wo 0.8 guna exp(-0.98), kareeb 0.30 ho jaata hai. Teesre ka overlap 0.1 hai, wo 0.49 ke paas rehta hai, isliye doosre number par wahi tay hota hai.

**Kyun ye example?** Ek round ke baad kram badal jaata hai, jo shuru ke ek sort se chhoot jaata.

### Brute force

Python loops ek ek overlap nikaalte hain. Ek class ke 4,000 boxes par ye kareeb 8 million overlap hain, kai second.

### Optimal

Ek class lo. Argmax se sabse bada score dhoondho, tie par wo pehla deta hai. Saare intezaar wale boxes ke saath overlap ek step mein nikaalo, phir mask karo ya multiply. Saare arrays ek hi mask se chhote karo. Sabse bada score cut se kam ho to ruk jao: score kabhi badhta nahi, aur aisa box sirf apne se kamzor boxes ko chhoo sakta hai.

## Code likho

Input padho, `thin_boxes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: Ek baar sort karke list par neeche chalte jaana. Ye sirf hard mode mein sahi hai.

**Chuno, sabse ek saath compare karo, arrays chhote karo, aur sabse bada phir se dhoondho.**
