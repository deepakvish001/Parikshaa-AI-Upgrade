## Samasya

**Har window ka sabse bada pixel rakho, phir har window ka number usi pixel ko wapas bhejo jise usne rakha.**

```text
Input       Output
1           9.000 9.000 9.000
1 3 4 2 1   9.000 9.000 9.000
5 1 1 2     0.000 0.000 0.000 0.000
3 9 9 0     0.000 12.000 9.000 0.000
4 2 9 7     0.000 0.000 0.000 0.000
1 2 3
4 5 6
```

Chaar windows wahi 9 rakhti hain, isliye us pixel par 1 + 2 + 4 + 5 = 12 jama hota hai; bagal wale 9 par 3 + 6 = 9.

## Samasya samjho

- `out` mein har window aur channel ki ek rakhi hui value hai.
- `dx` ka shape photo jaisa hai, wahan bhi jahan koi window nahi pahunchti.
- Tie mein sirf row order ka pehla pixel paata hai.

> **Note:** `dx` ka sum `g` ke sum ke barabar hota hai, kyunki har window apna number theek ek baar deti hai. Ye ek jaldi wali jaanch hai.

## Hal tak pahuncho

### Example 1: chaar pixels ki patti

Patti 3, 6, 2, 6 hai, window 2 ki hai aur 1 se chalti hai. Windows 6, 6, 6 rakhti hain: pehli do jagah 1 ko, teesri jagah 3 ko. g = 5, 1, 4 ho to pixels ko 0, 6, 0, 4 milta hai.

**Kyun ye example?** Isme ek overlap hai jo judta hai, aur do barabar values hain jo ek hi window mein nahi hain.

### Brute force

Har window par jao aur uske pixels ek ek karke padho. 40,000 pixels aur 32 by 32 ki window par ye kareeb 29 million reads hain, plain Python mein dheema.

### Optimal

Loops ko ulta karo. Window ke andar ki ek jagah ke liye saari windows ek hi array step mein dekhi ja sakti hain. Jagahon ko row order mein aur strict comparison se dekho to barabar walon mein pehla bachta hai. Har winner ki jagah ek flat number mein rakho, phir jagah ke hisaab se `g` ka sum lo.

## Code likho

Input padho, `blame_brightest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(C · Ho · Wo · k^2) hai aur extra space O(C · H · W) hai.

Aam galti: `dx[places] = g` likhna. Jab ek jagah do baar aati hai to sirf aakhri number bachta hai.

**Winner poora gradient leta hai, aur kai windows ka winner unhe jodta hai.**
