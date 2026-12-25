## Samasya

**Telescope se guzarti line ki aisi side chuno jo sabse badi kul value ikattha kare.**

```text
Input      Output
4          8
2 1 5
-1 2 3
-2 -1 -4
1 -3 2
```

Values 5, 3, −4 aur 2 hain. 5 aur 3 ek side me lamp ke bina aa jaate hain, total 8, aur isse behtar kuch nahi.

## Samasya samjho

- Side us direction se tay hoti hai jidhar wo dekhti hai.
- Source tab dikhta hai jab uska angle us direction se 90 degree se kam door ho.
- Theek 90 degree door wala source line par hai aur nahi dikhta.

> **Note:** Negative values ke saath best direction ek exact border ho sakti hai, jahan unchahe lamps line par baithte hain.

## Hal tak pahuncho

### Example 1: ek line par do lamps

10 ka star seedha upar aur −100 ke lamps seedhe left aur right rakho. Thoda left ya right dekhne par ek lamp dikhta hai. Seedha upar dekhne par dono lamps line par hain aur total 10 hai.

**Kyun ye example?** Sirf ek akeli direction jawab deti hai, to borders ke beech check karna kaafi nahi.

### Brute force

Har border direction aur uske do paas ke padosi try karo, aur har baar saare sources jodo. Ye quadratic hai.

### Optimal

Source `(x, y)` un directions me dikhta hai jo strictly `(y, −x)` aur `(−y, x)` ke beech hain. In 2n borders ko angle se sort karo aur ek chakkar ghumo. Angle 0 ke theek baad ke total se shuru karo. Har angle par pehle jaane wale sab ghatao aur total record karo: yahi us exact angle ki value hai. Phir aane wale sab jodo aur dobara record karo. Pseudo angle `u / (|u| + |v|)` in coordinates par alag directions ko safely alag rakhta hai.

## Code likho

Input padho, `bestView` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dome-shutter-stars-and-lamps-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: barabar angles ko ek ek event karke handle karna, ya entry ko exit se pehle rakhna.

**Open half plane me tie ka order hi poora sawal hai.**
