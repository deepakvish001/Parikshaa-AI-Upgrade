## Samasya

**Batao canteen ne kitne glass khole aur ek glass zyada se zyada kitni baar diya gaya.**

```text
Input   Output
5       2 2
1 1
1 2
2 2
2 1
1 1
```

Do students do naye glass lete hain. Pehle student 2 lautata hai aur baad me student 1, isliye student 1 wala glass upar hai. Student 1 dobara chai leta hai to wahi glass milta hai, uska doosra use.

## Samasya samjho

- `t = 1` matlab lena aur `t = 2` matlab lautana.
- Lauta hua glass upar rakha jaata hai, aur upar wala pehle jaata hai.
- Glass ek doosre se alag hain, isliye jawab is par depend karta hai ki kaun kab lautata hai.

> **Note:** Students ke haath me kitne glass hain, sirf isse jawab nahi milta. Lautane ka order tay karta hai ki upar kaunsa glass hai, aur kaunsa baar baar use hota hai.

## Hal tak pahuncho

### Example 1: teen students aur ek jaldi wapsi

Students 1, 2 aur 3 glass A, B aur C lete hain. Student 1 A lautata hai, to pile me A hai. Student 2 B lautata hai, aur B, A ke upar jaata hai. Agle student ko B milta hai, A nahi. To B ke do use hain aur A, C ka ek ek.

**Kyun ye example?** Jo glass pehle lauta, wo pehle bahar nahi jaata. Queue aur pile yahin alag hote hain.

### Brute force

Har glass ke saath uske lautne ka time rakho aur har take par saare free glass me sabse naya dhundho. 10^5 entries par ye lagbhag 2.5 billion checks tak ja sakta hai.

### Optimal

Free glass numbers ka stack rakho. Take par top nikalo; stack khaali ho to agle number ka naya glass banao. Uska counter 1 badhao aur yaad rakho ki wo student ke paas hai. Return par student ka glass push karo. Aakhir me glasses ki ginti aur sabse bada counter print karo.

## Code likho

Input padho, `glassUse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:canteen-tea-glass-used-most-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: sirf ye ginna ki ek time par kitne glass bahar hain, jaise aakhri liya hua glass hamesha pehle lautta ho.

**Jab sabse naya lauta hua pehle use ho, to stack rakho aur yaad rakho kiske paas kya hai.**
