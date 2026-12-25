## Samasya

**Jab saath wale do jumps barabar na hon to kitni jump lists ka sum n banta hai?**

```text
Input   Output
2 2     2
1 2     1
3 1
```

Sizes 1 aur 2 se teen steps 1 + 2 ya 2 + 1 se bante hain. List 1 + 1 + 1 mein size repeat hota hai, to wo allowed nahi.

## Samasya samjho

- Order matter karta hai, isliye `2 3` aur `3 2` do alag ways hain.
- Wahi dict sawaalon ke beech zinda rehti hai, to baad ke sawaal lagbhag free hain.

> **Note:** pichhla jump tay karta hai ki agle kaunse jumps allowed hain.

## Hal tak pahuncho

### Example 1: wahi height, alag pichhla jump

Sizes 1 aur 2 aur height 2 lo. `last = 0` par dono jumps khule hain: 2 kood kar khatam, aur 1 kood kar ek step bachta hai jahan 1 mana hai aur 2 bada hai. To 1 way hai. `last = 2` par sirf 1 wala jump bachta hai, phir kuch fit nahi hota: 0 ways. `last = 1` par 2 wala jump chalta hai: 1 way.

**Kyun ye example?** ek hi height ke alag jawab hain, isliye sirf height key nahi ho sakti.

### Brute force

Bina yaaddasht ke plain recursion har jump list dobara try karta hai. Calls kuch hi steps mein teen guna hoti jaati hain, aur height 300 par kabhi khatam nahi hoga.

### Optimal

Sawaal poori tarah `(n, last)` se tay hota hai. Zyada se zyada 301 heights aur `last` ki 5 values hain, to lagbhag 1500 alag sawaal hi hain. Pair ko `memo` mein dekho; na mile to har allowed jump ke jawab jodo, remainder lo aur store karo. Recursion zyada se zyada 300 calls gehri hai, Python ki limit ke andar.

## Code likho

Input padho, `ways` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(300 * k * k + q) hai aur extra space O(300 * k) hai.

Aam galti: sirf `n` ko key banana; alag pichhle jumps ke jawab mil jaate hain aur sirf kuch inputs par dikhta hai.

**Key un sab cheezon se banao jin par jawab depend karta hai.**
