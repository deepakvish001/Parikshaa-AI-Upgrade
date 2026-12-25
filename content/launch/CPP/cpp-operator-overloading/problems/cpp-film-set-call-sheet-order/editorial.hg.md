## Samasya

**`Shot` par kaunsa order sheet ko sorted aur repeat se saaf rakhta hai?**

```text
Input                   Output
4                       yes
add 5 3 2026 10 chase   yes
add 5 3 2026 40 song    no
add 5 3 2026 10 chase   5 3 2026 40 song
first                   2
                        5 3 2026 40 song
                        5 3 2026 10 chase
```

Do alag shots ek hi date par hain, to crew tay karta hai: `40` pehle, `10` baad. Dohraya hua `add` `no` deta hai, aur `first` song dikhata hai.

## Samasya samjho

- `add` aur `cancel` shot ko paanchon fields se dhoondhte hain, sirf order ke zariye.
- Date likhte day pehle hai par compare year pehle hota hai.
- Is order mein bada crew "chhota" ginta hai.

> **Note:** `operator<` kabhi `a < a` na kahe, aur `a < b` ho to `b < a` false hona chahiye.

## Hal tak pahuncho

### Example 1: teen shots, do dates

`2 1 2026 3 b`, `1 1 2026 3 c` aur `2 1 2026 9 a` add karo. Doosre ki date pehle hai, to wo pehla. Baaki do ki date same hai, aur crew `9` crew `3` se aage. Sheet `c`, `a`, `b` padhi jaati hai.

**Kyun ye example?** har key tabhi dekhi gayi jab usse pehle wali keys barabar thi.

### Brute force

Vector rakho, repeat ke liye usme dhoondho aur har add ke baad sort karo. `20000` additions par ye karodon comparisons hain.

### Optimal

Ek comparison likho jo year, month, day, crew, title se guzre. `std::tie` aisi list ko order mein compare karta hai; bada crew pehle laane ke liye dono crew values ko sides ke beech badal do. Phir `set<Shot>` baaki sab karta hai: `insert` batata hai ki shot naya tha ya nahi, `erase` batata hai kitne hate, aur `begin` order mein pehla hai.

## Code likho

Ek `CallSheet` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(q) hai.

Aam galti: title chhod dena, to set same date aur crew wale doosre shot ko chupchaap mana kar deta hai.

**Set ke liye jo field aap compare nahi karte, wo hai hi nahi.**
