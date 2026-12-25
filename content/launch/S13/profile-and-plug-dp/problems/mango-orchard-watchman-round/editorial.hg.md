## Samasya

**Saari jhopdiyon se guzarne wale closed walk ka sabse chhota cost batao, aur is cost wale plans ki ginti.**

```text
Input   Output
2 3     8 3
*.*
...
1 4
1 1
1 1 1
```

Do jaakar-wapas-aane wale walks, aur loop aur double walk ka ek mix, inka cost 8 hai, aur kuch isse sasta nahi. To jawab `8 3` hai.

## Samasya samjho

- Plan har lane ka ek number hai; chalne ka order matter nahi karta.
- Lanes aur crossings dobara use ho sakte hain.
- Ek hi jhopdi ho to khaali plan hi akela sabse sasta plan hai.

> **Note:** Costs 2^31 se upar ja sakte hain, par plans ki ginti modulo `1000000007` li jaati hai.

## Hal tak pahuncho

### Example 1: beech ka crossing jisse teen dead ends jude hain, har ek me jhopdi, saari lanes ka cost 5

Chowkidar teeno jhopdiyon par ek-ek karke jaata hai aur har baar beech me wapas aata hai. Har lane ka number 2 hai, beech ka sum 6 hai, aur cost 30 hai.

**Kyun ye example?** Yahan koi akela loop hai hi nahi, to simple loops wale DP ko kuch nahi milta.

### Brute force

Har lane ke liye 0, 1 ya 2 try karo. 25 by 5 ke map me 220 lanes hain, to ye kabhi khatam nahi hota.

### Optimal

Euler ke theorem se lanes ke numbers kisi round ke tab hi hain jab har crossing par sum even ho aur use hui lanes connected hon. Number 3 ya zyada ho to 2 ghatane par dono baatein bani rehti hain, to sabse saste plan me sirf 0, 1 aur 2 hain. Crossings par row by row jao. Border `c + 1` lanes kaat-ta hai; har ek ka number aur group rakho. Crossing par neeche aur right ke numbers aise chuno ki sum even ho, jhopdi par zero na ho, aur groups jodo. Group tab hi band ho sakta hai jab koi aur lane khuli na ho aur koi jhopdi baaki na ho. Har border ke liye sabse chhota cost aur uske ways hash table me rakho.

## Code likho

Input padho, `watchmanRound` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mango-orchard-watchman-round-run]]

Time complexity O(r · c · S), S is the number of border states (a few thousand for c = 5) hai aur extra space O(S) hai.

Aam galti: crossing par sirf do ya chaar lane ends allow karna. Dead ends ko chhe ya aath chahiye ho sakte hain.

**Steps ki jagah lanes gino, aur walk ek local rule aur connectivity ban jaata hai.**
