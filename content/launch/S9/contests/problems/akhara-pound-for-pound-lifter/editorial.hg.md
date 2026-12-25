## Samasya

**Uthaye gaye weight aur body weight ka sabse bada exact ratio wala pahalwan batao, barabari me halka wala.**

```text
Input        Output
3            3
100 150 90
80 100 60
```

Teeno score 1.25, 1.5 aur 1.5 hain. Aakhri do barabar hain, aur teesre pahalwan ka vajan 100 gram ke muqable 60 gram hai, isliye wahi chuna jata hai.

## Samasya samjho

- `lift[i]` aur `weight[i]` ek hi pahalwan ke hain.
- Score asli fraction hai, rounded decimal nahi.
- Barabar score me pehle vajan dekhte hain, phir number.

> **Note:** Values 10^9 tak jaati hain, isliye do alag score itne paas ho sakte hain ki double unhe alag na kar paye.

## Hal tak pahuncho

### Example 1: teen lifters aur ek naya leader

Lift 5, 7, 9 aur vajan 4, 5, 7 lo. Doosre ko pehle se compare karo: 7 guna 4 hai 28 aur 5 guna 5 hai 25, to doosra aage hai. Teesre ko doosre se compare karo: 9 guna 5 hai 45 aur 7 guna 7 hai 49, to leader wahi rehta hai.

**Kyun ye example?** Teeno score 1.3 ke aas paas hain, to aankh se andaza fail hota hai, jabki product har comparison turant suljha dete hain.

### Brute force

Har score ko exact fraction object rakho aur sort karo. Jawab sahi hai, par bade objects bante hain aur gcd nikaalte hain jinki zarurat nahi.

### Optimal

Dono vajan positive hain, to comparison ki dono taraf unse guna karne par disha nahi badalti. `lift[i] * weight[best]` ko `lift[best] * weight[i]` se compare karo. Har product zyada se zyada 10^18 hai, jo signed 64-bit integer me aata hai. Ek best index rakho aur use tabhi badlo jab naya score bada ho, ya barabar ho aur vajan kam. Hum left se right chalte hain aur poori barabari ko ignore karte hain, to chhota number bacha rehta hai.

## Code likho

Input padho, `strongest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:akhara-pound-for-pound-lifter-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: pehle divide karke doubles compare karna, ya do 32-bit values ko guna karna.

**Fractions compare karne ke liye cross multiply karo aur integers me hi raho.**
