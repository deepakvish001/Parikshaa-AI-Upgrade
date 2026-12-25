## Samasya

**Har branch ke liye deals ka paisa minus screens ka kharch, sabse bada batao.**

```text
Input         Output
6 5           22 1 11 1 0 0
1 1 2 4 3
3 6 5 4 1 2
2 1 10
5 4 6
2 1 9
3 3 11
6 3 7
```

Branch 3, 7 deti hai aur 18 paati hai, to 11. Branch 2 stations 4 aur 5 se 1 kamati hai. Branch 1 stations 1 aur 2 ko 9 me jodti hai aur 19 aur paati hai, to 22.

## Samasya samjho

- Station ka kharch ek hi baar lagta hai, chahe kai deals use karein.
- Deal branch `x` me tabhi ginti hai jab uska aakhri station `u` branch ke andar ho.
- Kuch na kharidna allowed hai, to koi jawab 0 se neeche nahi.

> **Note:** Managers alag-alag plan karte hain, par tree par ek hi pass sabka jawab de sakta hai.

## Hal tak pahuncho

### Example 1: ek line par costs 5, 0, 5

Line 1 - 2 - 3 lo, costs 5, 0, 5. Deal A sirf station 3 hai aur 5 deti hai, deal B 3 se 1 tak hai aur 5 deti hai. Station 3 poora A ko deta hai, phir station 1 poora B ko. Kuch nahi bachta, to saare profits 0 hain.

**Kyun ye example?** Agar station 3 pehle B ko deta, to A ke paas 5 bachte aur jawab galat hota.

### Brute force

Stations ke saare sets 2^30000 hain. Asli flow network me har deal aur station ka edge chahiye, 9 · 10^8 tak.

### Optimal

Minimum cut se: best profit = saari payments minus stations se deals tak ka maximum flow. Yaani jo deals ke paas bachta hai. Ye flow haath se banao: door ke stations se centre ki taraf chalo aur waiting deals heap me rakho. Station us deal ko deta hai jiska aakhri station sabse paas hai, kyunki baaki zyada der ruk sakti hain. Station `x` ke baad `u = x` wali deal apna bacha hissa rakhti hai. Branch ke andar ki deals hamesha pehle aati hain, isliye wahi flow har branch ke liye ek saath best hai: bache hisse upar jodte jao. Chhota heap bade me milao.

## Code likho

Input padho, `bestBranches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ad-screen-deals-in-every-branc-run]]

Time complexity O((n + m) · log^2 m) hai aur extra space O(n + m) hai.

Aam galti: sabse badi deal ko pehle dena. Sirf deal ka end matter karta hai.

**Jab flow network ek tree ho, to aisa greedy dhoondo jo network ke bina flow bana de.**
