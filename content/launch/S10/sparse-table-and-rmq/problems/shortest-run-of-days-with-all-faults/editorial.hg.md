## Samasya

**Har period ke andar dinon ka sabse chhota daur batao jisme x ka har fault type dikhe.**

```text
Input         Output
6 4 7         3
3 0 4 1 2 4   3
1 6           3
2 6           -1
3 6
4 5
```

Din 1 se 6 me, din 1 se 3 types 0, 1 aur 2 dikhate hain, to 3 din kaafi hain.

## Samasya samjho

- Daur complete tab hai jab uske numbers ke OR me `x` ka har bit ho.
- Poora daur `l` aur `r` ke beech hona chahiye.

> **Note:** Period har query me alag hai, par fix start din ka sabse accha daur hamesha wahi rehta hai.

## Hal tak pahuncho

### Example 1: aisa period jiska pehla complete daur sabse chhota nahi

x = 3 aur din 1, 0, 0, 2, 1 lo. Din 1 se daur din 4 par khatam hota hai, length 4. Din 4 se din 5 par, length 2.

**Kyun ye example?** Jawab baad wale start se aata hai, us pehle din se nahi jab period complete banta hai.

### Brute force

Har period par chalo aur har type ka pichhla din rakho. 30000 lambe periods par ye karib ek billion steps hai.

### Optimal

Start `i` ke liye `end[i]` wo sabse pehla din hai jo daur poora karta hai. Har bit ke agle din se ise right se left nikaalo. Baad wala start pehle khatam nahi ho sakta, isliye `end` kabhi ghatta nahi. To `end[i] <= r` wale starts ek seema tak ke saare starts hain, jo binary search se milti hai. `l` se us seema tak sabse chhota `end[i] - i + 1` sparse table se lo. Range khaali ho to `-1`.

## Code likho

Input padho, `shortestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-run-of-days-with-all-run]]

Time complexity O(30 n + (n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: `l..r` ke saare starts par minimum lena, jo `r` ke baad khatam hone wala daur utha sakta hai.

**Monotone end "r ke andar fit" ko starts ke prefix me badal deta hai.**
