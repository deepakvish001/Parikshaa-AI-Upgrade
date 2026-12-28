## Samasya

**Tosses ki sabse chhoti ginti nikalo jisse sabse achha mumkin faisla zyada se zyada delta chance se galat coin bataye.**

```text
Input              Output
2                  3 2 3.520000000e-01
0.4 0.6 0.5 0.36   0 1 2.000000000e-01
0.1 0.5 0.2 0.25
```

0.4 aur 0.6 wale coins ke teen toss par error 0.064 + 3 * 0.16 * 0.6 = 0.352 hai.

## Samasya samjho

- Heads ki ek hi ginti wale saare orders ek jaisa bolte hain, isliye sirf ginti maayne rakhti hai.
- Thaila maayne rakhta hai: rare coin ko zyada pakka saboot chahiye.
- Dono tarah ki galtiyan apne weights ke saath judti hain, alag alag limit nahi hoti.

> **Note:** Gap `q - p` aadha ho to lagbhag chaar guna toss lagte hain. Test rows par do models compare karne mein bhi yahi hota hai.

## Hal tak pahuncho

### Example 1: coins 0.5 aur 0.9, barabar likely

Do toss. 0, 1, 2 heads ke chances: A 0.25, 0.5, 0.25 deta hai aur B 0.01, 0.18, 0.81. Chhote wale judkar 0.44 hote hain, uska aadha 0.22. Beech ki line 1.4 heads aur likelihood dono kehte hain: B sirf do heads par.

**Kyun ye example?** Isme dikhta hai ki error numbers ki do rows ka overlap hai.

### Brute force

n = 0, 1, 2 aur aage ke liye heads ki saari ginti par sum lo. Jawab ek million ho to ye $5 \cdot 10^{11}$ terms hain.

### Optimal

Jo zyada toss dekhta hai wo aakhri ko chhod bhi sakta hai, isliye $e(n)$ kabhi nahi badhta aur interval aadha karna chalta hai. Ek `n` ke liye sabse achha faisla har ginti par zyada likely coin leta hai, aur error chhote hisson ka sum hai. Har coin ke chances uski choti ke aas paas log steps se banao aur unke sum se divide karo: na factorial, na underflow. Sabse chhote `n` par tie nahi ho sakta: tie hota to aakhri toss koi faisla nahi badalta, aur `n - 1` kaafi hota.

## Code likho

Input padho, `tosses_needed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(W log N) for the answer N, with W counts of heads between and around the two peaks hai aur extra space O(W) hai.

Aam galti: Line ko `p` aur `q` ke theek beech rakhna. Ye tabhi sahi hai jab `p + q = 1` ho aur thaila barabar ho.

**Do distributions ka overlap ek deewar hai jise koi chaalaak tareeka paar nahi karta.**
