## Samasya

**Passengers ko do stairs par aise baanto ki behas wale pairs alag hon aur dono ginti jitni ho sake kareeb hon.**

```text
Input   Output
7 5     1
1 2
1 3
1 4
5 7
6 7
```

Groups 1 aur 3, aur 2 aur 1 me bat-te hain. Doosre group ko sahi taraf ghumane par 4 aur 3 milte hain.

## Samasya samjho

- Har pair do alag stairs force karta hai.
- Jo passengers pairs ki kisi chain se jude nahi, wo alag-alag choose karte hain.
- Odd pairs wala loop nibhaya nahi ja sakta.

> **Note:** Bina pair wala passenger apne aap me ek group hai jiska difference 1 hai.

## Hal tak pahuncho

### Example 1: alag shape ke do groups

Ek group lo jo 4 aur 1 me batta hai, aur doosra jo 3 aur 1 me. Differences 3 aur 2 hain, to sabse achha 1 hai.

**Kyun ye example?** Group ka sirf difference matter karta hai, size nahi.

### Brute force

Har passenger ke liye dono stairs try karo. Ye 2 ki power n tareeke hain aur 25 passengers ke aas-paas kaam karna band ho jaata hai.

### Optimal

Har connected group ko do rang do; takraav ho to `-1`. Jis group me rangon ki ginti `x` aur `y` hai wo `x - y` ya `y - x` jodta hai. To `d = |x - y|` lo aur values ka ek subset positive chuno: total `T` aur subset sum `S` par result `|T - 2S|` hai. Total zyada se zyada `n` hai, to alag values sirf kuch sau ho sakti hain. Ek value ki `c` copies ko 1, 2, 4 wagairah ke bundles se badlo. Phir bitset par subset sum chalao.

## Code likho

Input padho, `bestBalance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-stairs-quarrel-pairs-balan-run]]

Time complexity O(n + m + n √n) hai aur extra space O(n + m) hai.

Aam galti: sabse bade group ko pehle halki side par daalna. Ye, jaise differences 3, 3, 2, 2, 2 par, fail hota hai.

**Jab kisi hisse ko sirf palta ja sakta ho, to problem signs chunne ki ban jaati hai, yaani subset sum.**
