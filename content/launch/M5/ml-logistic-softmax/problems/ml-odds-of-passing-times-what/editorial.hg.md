## Samasya

**Batao ki socha hua badlaav har student ke pass hone ke odds ko kis number se guna karta hai, aur naya chance kya hai.**

```text
Input                  Output
1                      2.718281828 0.731058579
3 2                    1.000000000 0.200000000
0.50 -1.00             0.135335283 0.288765406
0.5000 0.2000 0.7500
2.00 0.00
2.00 1.00
0.00 2.00
```

Student 3 weight -1 wale feature mein 2 jodta hai, isliye odds 3 guna hote hain 0.135335 se. Isse 0.406006 milta hai, aur 0.406006 / 1.406006 hota hai 0.288765.

## Samasya samjho

- Multiplier purane chance par depend nahi karta, sirf weights aur badlaav par.
- Wahi multiplier aadhe ke paas wale chance ko bahut hilata hai aur 0 ya 1 ke paas wale ko bahut kam.
- 1 se chhota multiplier chance ghatata hai; theek 1 use waisa hi chhodta hai.

> **Note:** Model odds ke logarithm ke liye seedhi line hai, chance ke liye nahi. Isliye "ek ghanta aur matlab 5 percent zyada" zyadatar students ke liye galat hai.

## Hal tak pahuncho

### Example 1: ek mock test aur

Weight 0.7 aur badlaav 1 lo, to multiplier lagbhag 2 hai. 0.5 wale student ke odds 1 se 2 hote hain, aur chance lagbhag 0.67. 0.9 wale student ke odds 9 se 18 hote hain, aur chance lagbhag 0.95.

**Kyun ye example?** Wahi ek test ek student ko 0.17 deta hai aur doosre ko 0.05, jabki odds dono ke double hote hain.

### Brute force

Student by student aur feature by feature jaane mein zyada se zyada 60,000 steps lagte hain, isliye ye kaafi tez hai; array wala roop wahi baat ek line mein kehta hai.

### Optimal

Naye features ke model mein se purane features ka model ghatao: constant aur purane features gayab ho jaate hain, aur log odds weight guna badlaav ke sum jitna hilte hain. `change @ w` ye sum sab students ke liye deta hai. Uska exponential multiplier $m$ hai. Naya chance $\frac{m p}{m p + 1 - p}$ hai, jo $p = 0$ aur $p = 1$ par bhi sahi hai, kyunki neeche kabhi 0 nahi hota.

## Code likho

Input padho, `after_the_change` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d) hai aur extra space O(n) hai.

Aam galti: Chance ko hi factor se guna kar dena. 0.6 ke chance aur 2.2 ke factor se 1.32 milega, jo koi chance hi nahi hai.

**Log odds mein weights judte hain, isliye odds mein unke asar guna hote hain.**
