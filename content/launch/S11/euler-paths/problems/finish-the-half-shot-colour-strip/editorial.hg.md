## Samasya

**Patti ko aise poora karo ki length L ki har string ek baar aaye, aur sabse chhoti patti chuno.**

```text
Input   Output
2 3     1110001011
111
```

111 ke baad digits 0001011 se takes 110, 100, 000, 001, 010, 101 aur 011 bante hain. 111 ke saath ye poore aath hain.

## Samasya samjho

- Group aakhri `L−1` digits hai. Digit `d` jodne se ek take use hota hai aur tum naye group me pahunchte ho.
- Shoot ho chuke frames in groups me ek walk hain.
- Poori patti har bacha hua take ek ek baar use karti hai.

> **Note:** `L = 1` par sirf ek khaali group hota hai.

## Hal tak pahuncho

### Example 1: do rang, do frames ke takes

Maano shot frames 01 hain. Groups akele digits 0 aur 1 hain. Take 01 use ho chuka, hum 1 par hain. Bache hain 00, 10 aur 11. 1 se pehle digit 0 aata hai, phir 0 par loop 00. Wo raasta 0 par khatam hota hai aur 11 chhoot jaata hai. Lautte waqt 11 usse pehle lag jaata hai, aur milta hai 01100.

**Kyun ye example?** Isse dikhta hai ki sabse chhota agla digit hamesha safe nahi hota.

### Brute force

Sabse chhota digit jodo aur poora graph search karke dekho ki baaki takes pahunch me hain. Sahi hai, par kharcha 100000 ke square jitna hai.

### Optimal

Takes groups ke beech directed edges hain. Poore graph me in aur out barabar hain, aur tumne ek walk hataayi, isliye baaki me tumhare group se ek path wali ginti hamesha hoti hai. Sirf reachability fail ho sakti hai. Explicit stack se Hierholzer chalao, digits chhote se bade, aur edge se wapas lautte waqt digit likho. Likhe digits ulat do. Agar bache takes se kam digits likhe, to `-1`. Shot frames me take dobara ho to bhi `-1`.

## Code likho

Input padho, `finishStrip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:finish-the-half-shot-colour-st-run]]

Time complexity O(k^L + L · length of shot) hai aur extra space O(k^L) hai.

Aam galti: greedy chalna aur atakte hi ruk jaana. Ek side loop pehle hi joda ja sakta tha.

**Balanced graph se ek walk hatane par Euler path ki degree shart bani rehti hai; bas connectivity jaancho.**
