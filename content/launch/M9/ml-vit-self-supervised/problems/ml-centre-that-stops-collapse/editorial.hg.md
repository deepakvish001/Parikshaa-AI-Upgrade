## Samasya

**Wo ek centre dhoondo jo har output ko barabar mean share de, phir alag views par teacher aur student ki tulna karo.**

```text
Input   Output
1       1.00000000 -1.00000000
1 2 2   0.63767514
1 1
3 0
1 0
0 0
1 0
```

Do outputs ho to sirf farq maayne rakhta hai. Farq 3 aur 1 dono 2 ke aas paas barabar hain, isliye centre (1, -1) hai aur loss 0.582 aur 0.693 ka mean.

## Samasya samjho

- Mean mein barabar ka matlab sapaat nahi: akeli photo apni pasand par pakki rehti hai.
- Centre sirf teacher ka hai.
- Student views 0 aur 1 ek baar kaam aate hain, baaki sab do baar.

> **Note:** Asli training teacher ke numbers ka chalta hua mean leti hai. Usse mean numbers barabar hote hain, mean shares nahi, aur kam temperature par dono alag hain.

## Hal tak pahuncho

### Example 1: ek laalchi output

Do rows (2, 0) aur (2, 0), temperature 1. Output 0 ko 0.881 milta hai. (1, -1) ghatane par do baar (1, 1) milta hai, aur dono ko 0.5. (2, 0) ghatane par bhi wahi shares hain; mean 0 ka niyam (1, -1) chunta hai.

**Kyun ye example?** Isse dikhta hai ki centre ke sirf farq ginte hain, isiliye linear system ko ek aur shart chahiye.

### Brute force

Har output ka centre temperature guna (`K` guna uska share) ke log se badhao, baar baar. Ye sahi hai aur kabhi nahi toot-ta, par jab photos ke groups lagbhag alag outputs lete hain to har round unke beech bahut kam badalta hai, aur dasiyon hazaar rounds lagte hain.

### Optimal

`F(c)` ko rows par temperature guna log-sum-exp ka mean plus `c` ka mean maano. Uski dhalaan `1/K` minus mean share hai, isliye barabar centre uska sabse neecha point hai, aur `F` convex hai. Uski curvature hai mean shares ka diagonal minus shares ke product ka mean, temperature se divide. Kadam ke liye system hal karo, `F` kaafi girne tak aadha karo, dohrao. Ant ke paas har round sahi digits ko dugna karta hai.

## Code likho

Input padho, `fair_centre_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R (n K^2 + K^3) + V n K) hai, jahan rounds R lagbhag 10 hain, aur extra space O(V n K + K^2) hai.

Aam galti: Centre kam hilne lage to ruk jaana. Groups hon to dheemi repair bahut thoda hilti hai aur phir bhi door hoti hai. Mean shares ko dekho.

**Jo shart chahiye use ek convex function ki dhalaan bana do, aur uska sabse neecha point hi jawab hai.**
