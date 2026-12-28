## Samasya

**Aise robot ke saath chalo jo har asli kadam se ek baar aur memory se `K` baar seekhta hai, aur uski aakhri score table do.**

```text
Input               Output
1                   0.000000 1.000000
3 2 2 1 0.5 0.5 0   4.000000 0.000000
0 1 0 1             0.000000 0.000000
1 0 8 -1
0.9000
0.2000
```

Delivery 8 ki hai, isliye aakhri jagah 4 seekhti hai. Purane pair ko ek baar dohraane se uska aadha hissa peeche aata hai: pehli jagah ko 1.

## Samasya samjho

- Pairs ki list pehli try ke kram mein hai, andar ka result sabse naya hai.
- Bonus pichhli asli try ke baad ke asli kadamon ke saath badhta hai; dohraana us number ko nahi badalta.
- Picks ek ke baad ek chalte hain, har ek pichhle ki chhodi table par.

> **Note:** Memory ke bina reward har trip mein ek jagah peeche khisakta hai. 100 jagah ke raaste ko lagbhag 100 trips chahiye. Dohraana use tab bhi khiskata hai jab robot khada ho.

## Hal tak pahuncho

### Example 1: ek gate jo band ho gaya

Pair (gate, aage) ne ek baar 10 diya tha aur ab -2 deta hai. alpha 0.5, gamma 0, kappa 0, score 5 hai. Asli kadam use 1.5 karta hai. Memory ab -2 kehti hai, aur do baar dohraane se -0.25 aur -1.125 ho jaata hai. Purana result rakhte to pehli hi baar mein wo wapas 5.75 pahunch jaata.

**Kyun ye example?** Ye dikhata hai ki galat memory, memory na hone se bhi jaldi nuksaan karti hai.

### Brute force

Har dohraane se pehle log phir padhne se sahi pair mil jaata hai, par 2,000 kadam par 60,000 dohraane 120 million rows hain.

### Optimal

Pehli try ke kram ke liye ek list, sabse naye reward, agli jagah aur kadam number ke liye ek dictionary. Seekhna ek chhota function hai jo dono tarah ke kadam use karte hain.

## Code likho

Input padho, `rehearse` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n (K + 1) A) hai aur extra space O(S A) hai.

Aam galti: `-1` ko index banakar table tak jaane dena. Koi error nahi aata: Python aakhri jagah le leta hai.

**Asli kadam do baar kaam aata hai: abhi ek baar sikhata hai aur memory se kai baar.**
