## Samasya

**Us loop ko theek karo jisme bench thela chunti hain aur phir thele chalte hain, taaki spread sirf gire.**

```text
Input     Output
1         0 0 1 1
4 2 1 2   0.500000
0         6.500000
1         5.166667 0.250000
6
7
0
1
```

Bench 1 pehle thela 1 ke saath jaati hai, jo 4.666667 par jaata hai; uske baad thela 0 paas hai, isliye round 2 mein groups {0, 1} aur {6, 7} bante hain.

## Samasya samjho

- Print hone wali pasand aakhri round ki hai, jo aakhri chaal se pehle bani.
- Jise kisi ne nahi chuna wo thela apni jagah rehta hai.
- Spread chaal ke baad naapa jaata hai, usi round ki pasand se.

> **Note:** Dono steps spread ko sirf ghata sakte hain: sabse paas wala thela chunna har bench ka apna hissa ghatata hai, aur tay group ke liye mean sabse achhi jagah hai. Isliye spread badhna galti ka saboot hai.

## Hal tak pahuncho

### Example 1: teen bench

Bench 0, 3, 4 aur thele 0 aur 4 par. Bench 0 thela 0 chunti hai; bench 3 aur 4 thela 1 chunti hain, jo 3.5 par jaata hai. Spread (0 + 0.25 + 0.25)/3 = 0.166667 hai. Poore numbers wala array 3 rakhta, aur spread 0.333333 hota.

**Kyun ye example?** Khoye hue decimals dekhne ke liye ek round kaafi hai.

### Brute force

Teeno steps seedhe loops se karo. Sahi hai, par 20,000 bench, 10 thele aur 20 rounds matlab 4 million distances, plain Python mein dheema.

### Optimal

Yahan do galtiyan chhupi hain. Chaal pichhle round ki pasand se hoti thi (round 1 mein sab zero), isliye thele purane groups ke peeche jaate the; nayi pasand pehle store karo. Aur `start.copy()` poore number wala type bhi copy karta hai, isliye store hote hi har mean kat jaata tha; float copy banao.

## Code likho

Input padho, `settle_carts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rounds * n * k * d) hai aur extra space O(n * k * d) hai.

Aam galti: Pehli galti ke baad ruk jaana. Sirf kram theek karne se pehla sample behtar dikhta hai, par jagah ab bhi poore numbers hain.

**Jo number kabhi badhna nahi chahiye, wahi loop ka sabse sasta test hai.**
