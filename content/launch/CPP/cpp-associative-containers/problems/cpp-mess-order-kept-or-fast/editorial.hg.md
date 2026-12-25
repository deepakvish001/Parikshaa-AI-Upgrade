## Samasya

**Kaunsa container dhoondhne, jodne, hatane ke saath dictionary order mein agla naam bhi de sakta hai?**

```text
Input        Output
7            meena
1 meena 40   0
1 arun 30    2
4 arun       yes
2 ravi       meena
5
3 arun
4 a
```

`arun` ke baad pehla naam `meena` hai. `ravi` poochne par `0` aata hai aur kuch likha nahi jaata, isliye `people` `2` kehta hai. `arun` ke jaane ke baad `a` ke baad `meena` hai.

## Samasya samjho

- `after` ko word se sach mein bada naam chahiye.
- Word book mein na bhi ho sakta hai.
- Dues `int` ki had se bade ho sakte hain.

> **Note:** container ka faisla agla naam wali request karti hai, lookups nahi.

## Hal tak pahuncho

### Example 1: book par chalna

`bala`, `dev` aur `chitra` ko `map` mein daalo; wo unhe `bala`, `chitra`, `dev` ke order mein rakhta hai. `upper_bound("bala")` `chitra` par hota hai. `upper_bound("c")` bhi `chitra` par, aur `upper_bound("dev")` `end()` hai, to jawab `none`.

**Kyun ye example?** `lower_bound("bala")` khud `bala` de deta.

### Brute force

`unordered_map` lo aur `after` ke liye saare names padh kar sabse chhota bada naam rakho. Har aisi call ki keemat book ka size hai, to `30000` names aur `30000` calls se lagbhag nau sau million comparisons hote hain.

### Optimal

`map` ek balanced tree hai, key se sorted. `eat` mein `book[name] += rupees`, value `long long`. `dues` mein `find`, taaki kuch insert na ho. `pay` mein `erase`, jo batata hai kitni keys hateen. `after` ke liye `upper_bound(word)`, yaani word se badi pehli key. Har call logarithm mein. `unordered_map` ke saath names ka `set` bhi chalta hai; ek `map` seedha hai.

## Code likho

Ek `MessBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: "tez" samajh kar `unordered_map` chunna aur phir use scan karna.

**Container sabse mushkil sawaal dekh kar chuno.**
