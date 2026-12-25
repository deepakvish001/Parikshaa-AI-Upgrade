## Samasya

**Teen chhote functions se marks ko kaise badlein, kuch rakhein aur ek code mein jodein?**

```text
Input      Output
3 5 40     55 75
50 20 70   240
```

5 ka bonus 50, 20, 70 ko 55, 25, 75 bana deta hai. Cut 40 hai, to 25 nikal jaata hai. Code 0 se shuru hokar 55 aur phir 55 * 3 + 75 = 240 banta hai.

## Samasya samjho

- Steps ka order zaroori hai: cut bonus ke baad wale marks par check hota hai.
- Wahi marks alag order mein alag code dete hain.

> **Note:** `map` aur `filter` lazy objects dete hain jin par sirf ek baar chala ja sakta hai.

## Hal tak pahuncho

### Example 1: bonus se bacha student

Bonus 10, cut 40 aur marks 35, 30, 95 lo. Bonus ke baad 45, 40 aur 100 milte hain, kyunki 105 ko 100 kar diya jaata hai. Teeno cut tak pahunchte hain, jabki pehle do 40 se neeche the. Code 45, phir 45 * 3 + 40 = 175, phir 175 * 3 + 100 = 625 hota hai.

**Kyun ye example?** isme cap, naye marks par cut aur chalta hua code teeno dikhte hain.

### Brute force

Ek loop mein `if` aur ek running variable sab kar deta hai. Speed theek hai, `O(n)`, par teeno kaam mil jaate hain aur alag alag reuse nahi ho sakte.

### Optimal

`map(lambda m: min(100, m + bonus), marks)` har mark badalta hai. `filter(lambda m: m >= cut, marks)` pass wale rakhta hai. `functools` ka `reduce` score ko ek mark se agle mark tak le jaata hai, `0` se shuru karke. Har step mein har mark ek baar chhua jaata hai, to kaam `O(n)` hai.

## Code likho

Input padho, `house_score` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `reduce` ki start value chhod dena; har non-empty list par chalta hai aur jis din koi pass nahi hota us din crash karta hai.

**`reduce` ke teesre argument mein khali input ka answer do.**
