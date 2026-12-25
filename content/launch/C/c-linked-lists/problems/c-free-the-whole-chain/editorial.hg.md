## Samasya

**List ko chhota ya khatam kaise karein aur har chhoote node ko wapas kaise dein?**

```text
Input   Output
2 4     1 5
A 1 5   2 6
A 1 6   3 7
A 2 7   2 5
K 1 1   left 0
```

Teen additions ke baad teen blocks istemal mein hain. Route 1 ka ek stop rakhne par code 6 wala node drop hota hai, do blocks bachte hain aur route 5 par khatam hota hai.

## Samasya samjho

- Jo node kat gaya par drop nahi hua, wo ginti mein rehta hai.
- Har route apni alag list hai.

> **Note:** sirf head free karne se ek node free hota hai, peeche ki list nahi.

## Hal tak pahuncho

### Example 1: chaar mein se do rakho

Stops 4, 1, 7, 2 lo aur do rakho. Doosre node, yaani 1 wale, tak jao. 7 se shuru hone wali tail hatani hai. 7 ke baad wala node save karo, 7 drop karo, phir 2 drop karo; uska saved `next` `NULL` hai, to loop khatam. Aakhir mein node 1 ka link `NULL` karo. Do blocks abhi istemal mein hain.

**Kyun ye example?** tail mein ek se zyada nodes hain, isliye ek drop kaafi nahi.

### Brute force

Pehle `k` stops ko naye nodes mein copy karo aur poori purani list drop karo. Sahi hai par fizool.

### Optimal

Chain free karne wala ek loop likho: `p->next` yaad rakho, `p` ko `drop_stop` ko do, yaad rakhe pointer se aage chalo. `k == 0` mein ise head par chalao aur `NULL` return karo. Bade `k` mein zyada se zyada `k - 1` links chalo. Agar abhi bhi kisi node par ho, to uske `next` par loop chalao aur wo link `NULL` karo, taaki koi usse free memory mein na jaaye.

## Code likho

Input padho, `keep_first` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * q) hai aur extra space O(q) hai.

Aam galti: `p` drop karne ke baad `p = p->next` likhna, jo wapas di hui memory padhta hai.

**Agla pointer save karo, node free karo, phir aage badho.**
