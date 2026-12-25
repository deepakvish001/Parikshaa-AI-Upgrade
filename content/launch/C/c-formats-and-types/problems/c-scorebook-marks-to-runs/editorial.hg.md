## Samasya

**Har likhe nishaan ko runs mein aur ek ginti ko letter mein kaise badlein?**

```text
Input   Output
4b.W1   2 D
```

Nishaan `4b.W1` 4, 2, 0, -5 aur 1 jodte hain. Sum 2 hai. `4`, `b` aur `1` wali balls ne 0 se zyada joda, to ginti 3 hai aur badge `A` se teen letter aage, yaani `D`.

## Samasya samjho

- Input ka har character ek ball hai.
- Character `'0'` number 0 nahi hai; computer ke andar uska apna code hota hai.
- `Z` ke baad badge phir se ghoomta hai.

> **Note:** letters aur digits apne apne group mein line se hote hain, isliye difference se position mil jaati hai.

## Hal tak pahuncho

### Example 1: ek chhota over

Nishaan `c7W` lo. `c` ke liye `'c' - 'a'` 2 hai, aur ek jodne par 3 runs. `7` ke liye `'7' - '0'` se 7 runs. `W` ki value -5 hai. Total 5 hua. Do balls par run bane, to badge `'A' + 2` yaani `C`.

**Kyun ye example?** isme ek letter, ek digit aur ek wicket hai, teeno tarah ka kaam.

### Brute force

Har possible nishaan ke liye ek `if` likho, ya lambi table bana kar usme dhoondo. Answer sahi aata hai, par 38 cases type karne padte hain aur ek typing galti pakadna mushkil hai.

### Optimal

`char` ek chhota poora number hai, to use compare bhi kar sakte ho aur usme se ghata bhi sakte ho. `>=` aur `<=` se dekho nishaan kis group mein hai. Group ke andar pehla character ghatao. Badge ke liye ulta karo: ginti ka 26 se remainder `'A'` mein jodo. Har ball par bas ek step ka kaam hai.

## Code likho

Input padho, `mark_runs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: letters mein `+ 1` bhool jaana, jisse `a` ki value zero ho jaati hai, ya poori ginti `'A'` mein jod dena aur `Z` ke baad ajeeb symbols print karna.

**Characters number hi hain: position ke liye pehla character ghatao, letter wapas paane ke liye jodo.**
