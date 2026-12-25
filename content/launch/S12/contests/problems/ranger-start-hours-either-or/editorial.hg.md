## Samasya

**Start hours ke har either-or note ko maano, aur sabse der wala start jitna ho sake jaldi rakho.**

```text
Input           Output
3 4             4
1 >= 5 2 >= 4
1 <= 0 1 <= 0
2 <= 3 3 >= 1
3 <= 2 2 >= 9
```

Ranger 1 hour 0 par tay hai, isse ranger 2 ko 4 par jaana padta hai, to jawab 4 hai.

## Samasya samjho

- Hours 0 se shuru poore numbers hain.
- Note ke liye bas ek hissa sach hona kaafi hai.
- `-1` matlab koi bhi hours nahi chalte.

> **Note:** Kisi hisse ka sach-jhooth sirf likhe gaye hours par badalta hai.

## Hal tak pahuncho

### Example 1: ek choice jo aage tak asar karti hai

Notes lo "ranger 1 hour 2 ya baad me, ya ranger 2 hour 5 ya baad me" aur "ranger 1 hour 1 ya pehle, ya wahi". Ranger 1 jaldi rehta hai, to ranger 2 ko 5 lena padta hai, aur sabse der wala hour 5 hai.

**Kyun ye example?** Jo hissa free lagta hai use doosra note cheen sakta hai.

### Brute force

Har ranger ke liye har hour try karo. 20000 rangers par ye namumkin hai.

### Optimal

Har ranger ke wo cuts likho jahan koi hissa badalta hai: "p ya baad" ke liye `p`, "p ya pehle" ke liye `p + 1`. Ek variable kahe ki ranger us cut par ya baad me nikalta hai. Bada cut sach ho to chhota bhi sach. Har note do literals ka OR hai, to poora sawaal 2-SAT hai. Limit `T` ke liye `T` se upar wale har cut ka variable false karo. Notes tab possible hain jab koi variable apne ulte ke saath ek strongly connected component me na ho. Bada `T` aur aasaan hai, isliye 0 aur cuts par binary search.

## Code likho

Input padho, `latestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ranger-start-hours-either-or-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: ek hi ranger ke do cuts ke beech ke arrows bhool jaana.

**Threshold wali baatein integers ke chhota-ya-bada rules ko 2-SAT bana deti hain.**
