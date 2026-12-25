## Samasya

**Theek `k` cards chuno jinka sum sabse bada ho aur `M` se divide karne par remainder `r` de.**

```text
Input          Output
6 3 5 2        22
4 10 7 1 9 6
```

10 + 9 + 7 = 26 ka remainder 1 hai. 10 ko 6 se badlo to 22, jiska remainder 2 hai. Inke beech ka koi sum nahi chalta.

## Samasya samjho

- Theek `k` cards lene hain, na zyada na kam.
- Remainder 0 se M - 1 tak hota hai, negative sum ka bhi.
- Koi hand na chale to `IMPOSSIBLE` print hota hai.

> **Note:** Kai languages me negative number ka `%` negative aata hai.

## Hal tak pahuncho

### Example 1: ek ki jagah do swaps

Cards 50, 45, 40, 36, 31, 2 lo, k = 3, M = 5 aur r = 2. Top hand 135 ka remainder 0 hai. Ek swap 36 ya 31 laata hai aur remainder 1 deta hai, ya 2 laata hai aur sum 97 ke saath remainder 2 deta hai. Do swaps 45 aur 40 ki jagah 36 aur 31 laate hain: sum 117 ka remainder 2 hai. To do swaps jeette hain.

**Kyun ye example?** Isse dikhta hai ki chhote swaps milkar ek bade swap se achhe hote hain.

### Brute force

Saare hands try karo. 60 cards aur k = 30 par karib 10^17 hands hain.

### Optimal

Top hand se jaane wale cards ko aane wale cards se jodo: har swap 0 ya zyada ka nuksaan karta hai. Maano `M` ya zyada swaps hain. 0, 1, ..., M swaps ke baad ke badlaav ka remainder likho: do values barabar hongi, to unke beech ke swaps sum ko `M` ke multiple se badalte hain. Unhe wapas karo: remainder wahi rehta hai aur sum chhota nahi hota. Isliye `M` se kam swaps kaafi hain. Har remainder ke andar ke `M - 1` sabse chhote aur bahar ke `M - 1` sabse bade cards rakho, dono taraf ginti aur remainder ki table bharo, aur jodo.

## Code likho

Input padho, `bestTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:best-k-cards-with-remainder-run]]

Time complexity O(n log n + M^4) hai aur extra space O(n + M^2) hai.

Aam galti: har remainder ka sirf ek card rakhna. Wahi remainder baar baar chahiye ho sakta hai.

**Jab changes ka ek run khud ko cancel kar sakta hai, to optimum greedy jawab ke paas hi hota hai.**
