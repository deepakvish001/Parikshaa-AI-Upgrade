## Samasya

**Tests ke un sets ko gino jo sabse lamba strictly rising chart banate hain.**

```text
Input            Output
5                3
40 70 55 55 80
```

Best length 3 hai. Charts hain 40 55 80, jisme 55 ki koi bhi ek copy, aur 40 70 80, yaani kul teen.

## Samasya samjho

- Chart test numbers ka set hai, isliye alag jagah ke do barabar marks alag charts banate hain.
- Strictly zyada ka matlab barabar marks ek ke baad ek nahi aate.
- Jawab `1000000007` se modulo chahiye kyunki isme sainkdon digits ho sakte hain.

> **Note:** Ginti sirf sabse badi length wale charts ki hai. Chhote charts kabhi nahi gine jaate.

## Hal tak pahuncho

### Example 1: ek mark ki do copies

Marks 2, 6, 6, 9 lo. 2 ki length 1, ek tareeka. Har 6 ki length 2, ek tareeka. 9 ki length 3 hai aur har 6 se ek tareeka milta hai, to 2 tareeke. Sirf 9 ki length 3 hai, to jawab 2.

**Kyun ye example?** Isse dikhta hai ki jab do pehle wale tests same length dete hain to counts jodte hain.

### Brute force

Tests ka har set aazmao aur dekho kaun sa rising hai. 3000 tests par 2^3000 sets hain, isliye ye sirf chhote input jaanchne ke kaam ka hai.

### Optimal

Test `i` par khatam hone wala sabse lamba chart kisi pehle chhote mark par khatam chart me test `i` jodne se banta hai. Isliye `length[i]` aur `ways[i]` rakho. Har pehle wale `j` ko dekho jiska mark chhota hai: agar `length[j] + 1` bada hai to `ways[j]` copy karo; barabar hai to `ways[j]` jodo. Aakhir me un sab `i` ke `ways[i]` jodo jinki length sabse badi hai.

## Code likho

Input padho, `countCharts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-count-longest-rising-p-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: sirf ek end ka count batana. Kai alag tests par sabse lamba chart khatam ho sakta hai.

**Jab sawaal pooche ki best jawab kitne hain, to best value ke saath ek count bhi lekar chalo.**
