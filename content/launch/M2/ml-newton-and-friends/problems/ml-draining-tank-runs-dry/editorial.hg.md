## Samasya

**Khaali hoti tanki ke teen numbers ko ek ke baad ek seedhi line wale fit se nikaalo, aur batao ki tanki kab khaali hogi.**

```text
Input         Output
1             2.500000000 1.500000000 0.500000000 1.666666667
4 1 2 1 0     7.500000000 0.562500000
0 1 2 3
6.5 1.5 0 1
```

Khaali tanki ki do readings c tay karti hain, aur baaki do r aur k tay karti hain: har ek 0.5 se badalta hai. Squares ka sum 7.5 se 0.5625 ho jaata hai.

## Samasya samjho

- Step bachi hui misses ko fit karta hai, readings ko nahi.
- Teeno badlaav ek saath nikalte hain, kyunki wo wahi readings baantte hain.
- Return kiye gaye sums mein shuruaat bhi hai.

> **Note:** Readings ka root lekar seedhi line banana yahan kaam nahi karta: gauge ki galti c root ko bigaad deti hai, aur chhoti unchaiyan zyada gini jaatin.

## Hal tak pahuncho

### Example 1: do readings wala khayal

Maano c 0 pata hai, r = 3, k = 1, aur readings time 0 par 10 aur time 1 par 5 hain. Model 9 aur 4 kehta hai, isliye dono misses 1 hain. Rows (6, 0) aur (4, -4) hain. Pehli se r 1/6 se badalta hai. Doosri se 4/6 - 4 guna k ka badlaav 1 hai, isliye k -1/12 se badalta hai.

**Kyun ye example?** Do rows aur do anjaan numbers haath se solve ho jaate hain, aur k wale column ka minus sign jaanchna aasaan hai.

### Brute force

Har reading ke nau products jodo aur teen equations determinants se solve karo. Yojana wahi hai, par 50,000 readings aur 20 steps mein ek crore se zyada saade guna lagte hain.

### Optimal

u = max(0, r - k t) ke saath slopes 2u, -2tu aur 1 hain. Khaali tanki ke liye u 0 hai, isliye pehle do apne aap 0 ho jaate hain. Teen columns saath rakho, abhi ki miss ke saath least squares solve karo aur badlaav jodo.

## Code likho

Input padho, `fit_tank` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · steps) hai aur extra space O(n) hai.

Aam galti: Unchai mein max lena par slopes mein nahi. Tab khaali tanki ki readings bina wajah r aur k ko dhakelti hain.

**Curve ki jagah seedhi line wali copy lo, copy ko fit karo, aur nayi jagah par nayi copy lo.**
