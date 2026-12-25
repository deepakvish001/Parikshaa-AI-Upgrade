## Samasya

**Zyada se zyada loads rakho, har load apne ring wale hisse ke ek chamber me.**

```text
Input   Output
3 4     3
1 1 1
1 1
1 1
3 1
2 2
```

Load 1 aur 2 dono chamber 1 chahte hain, isliye ek hi aata hai. Load 3 aur 4 chamber 3 aur 2 lete hain, kul 3 loads.

## Samasya samjho

- Hissa sirf aage ki taraf jaata hai, aur chamber n se chamber 1 par ja sakta hai.
- `cap[i]` batata hai ki chamber `i` kitne loads le sakta hai.
- Capacity 0 wala chamber kisi load ke kaam nahi.

> **Note:** Seedhi line par sabse achha niyam hai ki har jagah wo waiting load rakho jo sabse pehle khatm hota hai.

## Hal tak pahuncho

### Example 1: chaar chambers aur end ke paar jaata hissa

4 chambers lo jinki capacity 1, 0, 0, 1 hai aur do loads jinka hissa 4 se 1 hai. Pehla chakkar chamber 4 par dono ko dekhta hai aur ek rakhta hai. Doosra wait karta hai aur doosre chakkar ke shuru me chamber 1 paata hai. Doosre chakkar me chamber 4 bhi naya load leta hai, to ek round ke dono loads rakhe jaate hain: jawab 2.

**Kyun ye example?** Chamber 1 se chamber n tak ek hi baar chalne wala tareeka in loads ko chamber 1 kabhi nahi dega.

### Brute force

Har capacity unit ki ek jagah banao aur har load se augmenting path chalao. 40000 loads ke saath ye bahut slow hai.

### Optimal

Socho ki yahi round baar baar dohraya jaata hai. Tab ye seedhi line ban jaati hai, jahan aage chalkar sabse pehle khatm hone wala load lena best hai. Koi hissa ek chakkar se lamba nahi, isliye ek warm-up chakkar ke baad waiting loads har agle chakkar jaise hi dikhte hain. 2n steps chalo, naye load ka aakhri step min-heap me daalo, expired hatao, `cap[i]` tak do, aur sirf n ke baad ke steps gino.

## Code likho

Input padho, `maxLoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-kiln-green-brick-loads-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: ring ko chamber 1 par kaat dena, jisse end paar karne wale loads kho jaate hain.

**Circle ho to ek chakkar warm-up karo aur agla gino.**
