## Samasya

**Har counter se ek dish wali har plate try karke best plate kaise batayein?**

```text
Input        Output
2 50         5
2 30 20      50
3 20 30 20   1 1
```

Chhe totals order mein 50, 60, 50, 40, 50, 40 hain. Paanch 50 ke andar hain, best 50 hai, aur uski pehli plate `1 1` hai.

## Samasya samjho

- Har counter theek ek dish deta hai, aur counters ki ginti badalti hai.
- Alag numbers par same price wali dishes phir bhi alag plates hain.

> **Note:** tie ka rule wahi order hai jisme `product` apne tuples deta hai.

## Hal tak pahuncho

### Example 1: do plates ke beech tie

Counters `[4, 6]` aur `[6, 4]` lo, money 10. Plates `1 1` (10), `1 2` (8), `2 1` (12), `2 2` (10) ki tarah aati hain. Teen affordable hain aur best total 10 hai. `1 1` pehle pahunchi, to `2 2` use replace nahi karegi.

**Kyun ye example?** do plates ka best total same hai, jo tie rule ko test karta hai.

### Brute force

Ek khaali plate se shuru karo aur har counter ke liye har aadhi plate mein har dish jodo. Ye kisi ko dekhne se pehle saari plates memory mein rakhta hai, 59049 tak.

### Optimal

`*` ke saath `product` kitni bhi lists leta hai aur plates ek ek karke deta hai. Use dish numbers ki ranges do, taaki har tuple pehle se answer ke format mein ho. Wo aakhri counter sabse tez badalta hai, isliye chhote pehle numbers wali plates pehle aati hain. Har affordable plate gino aur best tabhi badlo jab total strictly bada ho. Isse barabar plates mein pehli wali rehti hai.

## Code likho

Input padho, `best_plate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(9^k * k) hai aur extra space O(k) hai.

Aam galti: best update karte waqt `>=` likhna, jo pehli ke bajay aakhri tied plate rakhta hai.

**Har list se ek chunav ke liye `product(*lists)` use karo.**
