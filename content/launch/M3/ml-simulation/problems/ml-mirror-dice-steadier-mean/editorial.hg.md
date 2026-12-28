## Samasya

**Average score ek baar mirror jodiyon se aur ek baar naye rounds se andazo, barabar kharch mein, aur dono ka sachcha error do.**

```text
Input       Output
1           5.000000000 0.000000000 4.000000000 1.779513042
2 1 1 0 0
10
0.1
0.4
0.1
0.4
0.2
0.9
```

Seedhe score mein har jodi ka average 5 hai, jo asli mean hai, isliye do jodiyan hi use pa leti hain. Chaar plain rounds ab bhi 1 door hain.

## Samasya samjho

- Mirror round ke **har** number ko badalta hai, sirf ek ko nahi.
- Jodiyan `m` values deti hain, plain tareeka `2m`; dono ka kharch `2m` rounds hai.
- Error 0 ho sakta hai aur sahi hai.

> **Note:** Jodi ke average ka failaav is par hai ki dono hisse saath kaise chalte hain. Ulta chalen to wo do azaad rounds se kam hota hai. Saath chalen to badhta hai, ek akele round ke failaav tak.

## Hal tak pahuncho

### Example 1: badhti hui curve

$\text{game}(x) = x^2$ lo aur `u` = 0.2, 0.6. Jodiyan 0.04 ke saath 0.64 aur 0.36 ke saath 0.16 hain, isliye values 0.34 aur 0.26. Mean 0.30 hai aur error 0.04; asli mean 1/3 hai.

**Kyun ye example?** Akele scores 0.04 se 0.64 tak jaate hain, par jodi ke averages paas paas hain.

### Brute force

Loops se round by round khelo. Sahi hai, par game ek baar mein ek hi row ke liye chalta hai.

### Optimal

`1 - u` poori table ka mirror hai. Game do baar chalao, dono arrays ka row by row average lo, aur tabhi failaav naapo, `ddof=1` ke saath, aur `m` ke root se divide karo. Plain tareeka apne `2m` scores ke saath yahi karta hai.

## Code likho

Input padho, `mirror_and_plain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m d) hai aur extra space O(m d) hai.

Aam galti: Mirror tareeke ke saare `2m` scores ek array mein daal dena. Mean sahi hai, par error phir ye nahi batata ki jodi ke hisse ek doosre ko kitna kaatte hain.

**Score sirf badhe ya sirf ghate to mirror karo; jodiyan gino, rounds nahi.**
