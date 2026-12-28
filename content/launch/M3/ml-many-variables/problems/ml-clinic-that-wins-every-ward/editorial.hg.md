## Samasya

**Do clinics ko overall rates se aur phir wards ke ek common mix par compare karo, aur batao ki behtar clinic badalti hai ya nahi.**

```text
Input   Output
1       0.500000 0.700000 0.650000 0.550000 1
2
10 40
9 16
40 10
32 3
```

A dono wards mein behtar hai, par uske 50 mein 40 patients mushkil ward mein hain. Overall uska 0.5 hai aur B ka 0.7; common mix par 0.65 aur 0.55.

## Samasya samjho

- Overall rate bhi ward rates ka weighted mean hai, jismein weights clinic ke apne patients hain.
- Mix rate dono ko ek hi weights deta hai, isliye farq sirf ward rates ka bachta hai.
- Jo ward ek clinic ne dekha hi nahi, wahan uska rate nahi hai, isliye use nahi le sakte.

> **Note:** Mix rate tabhi sahi hai jab ward hi batata ho ki mushkil cases kise milte hain. Agar ward ke andar bhi patients alag hon, to comparison phir bhi barabari ka nahi.

## Hal tak pahuncho

### Example 1: do chhote wards

A ne 1 aur 4 patients dekhe, 1 aur 1 theek hue. B ne 4 aur 1 dekhe, 3 aur 0 theek hue. Overall A ka 0.4 aur B ka 0.6. Har ward mein 5 patients hain, isliye A ko (1 + 0.25) / 2 = 0.625 aur B ko (0.75 + 0) / 2 = 0.375 milta hai.

**Kyun ye example?** Das patients mein order ka palatna haath se check ho jaata hai.

### Brute force

Ek ek ward par jao, dono clinics ke saare patients pehle A ko phir B ko do, aur jodo ki kaun theek hota. Kharch kam hai; khatra rules mein hai, time mein nahi.

### Optimal

Ek mask shared wards rakhta hai. Weights wahan dono clinics ke patients hain, unke sum se divide kiye hue. Do weighted sums mix rates dete hain. Flip do farq dekhta hai: ek saaf positive aur doosra saaf negative hona chahiye.

## Code likho

Input padho, `compare_clinics` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g) hai aur extra space O(g) hai.

Aam galti: Na dekhe hue ward ko rate 0 dena, ya uske patients ko total mein chhod dena. Dono us ward ke liye mix rate girate hain jahan clinic ne kaam hi nahi kiya.

**Do averages compare karne se pehle dekho ki dono ek hi mix par nikle hain.**
