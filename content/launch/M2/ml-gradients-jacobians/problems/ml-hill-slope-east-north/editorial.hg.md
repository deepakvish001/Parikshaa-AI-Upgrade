## Samasya

**Pahaad ki height ek formula hai jisme squares aur ek mixed term hai; har diye gaye point par east aur north ka exact slope nikalo.**

```text
Input              Output
2                  7.000000 7.000000
2                  -3.000000 9.000000
1 3 -2 0 5 7       0.000000 0.000000
2 1
0 -1
1
0.5 0 0 -4 0 100
4 9
```

(2, 1) par y ko 1 par rokne se east slope 4 + 3 = 7 aata hai; x ko 2 par rokne se north slope 6 − 4 + 5 = 7.

## Samasya samjho

- Column 0 wo slope hai jab sirf `x` chale, column 1 jab sirf `y` chale.
- Slopes har point par badalte hain, kyunki zameen mudi hui hai.
- Aakhri number `g` poore pahaad ko upar uthata hai aur koi slope nahi badalta.

> **Note:** Dono slopes ko ek row mein saath likho to use gradient kehte hain. Is chapter ke agle problems use har jagah lete hain.

## Hal tak pahuncho

### Example 1: school ke paas ka pahaad

$h = x^2 - 2xy + 3y$ ko (3, 1) par lo. y ko 1 par roko: formula $x^2 - 2x + 3$ ban jaata hai, slope 2x − 2 = 4. x ko 3 par roko: 9 − 6y + 3y banta hai, slope −3. Jawab 4 aur −3 hai.

**Kyun ye example?** Mixed term har disha mein alag kaam karta hai, aur ek letter ko rokne se ye aasani se dikhta hai.

### Brute force

Python loop mein points par chalo aur chhe mein se har term par power rule lagao. Ye sahi hai, par 20,000 points mein se har ek ke liye loop chhe baar chalta hai.

### Optimal

Slopes kaagaz par ek baar nikal lo. East: 2ax + by + d. North: bx + 2cy + e. Phir columns `points[:, 0]` aur `points[:, 1]` ko poore arrays ki tarah lo aur dono results ko columns bana kar saath rakho.

## Code likho

Input padho, `two_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Mixed term ko chhod dena. Usme x bhi hai aur y bhi, isliye wo dono slopes ka hissa hai.

**Ek letter chalao, baaki ko roko, aur ek letter wala purana slope hi kaafi hai.**
