## Samasya

**Har sawaal ke liye wo pehla din batao jab u ke circle me kam se kam s verified users hue.**

```text
Input       Output
5 4 4       1
1 0 1 1 0   3
1 2         2
3 4         -1
2 4
4 5
2 1
2 3
3 2
5 4
```

Din 1 par users 1 aur 2 milte hain, to user 2 ko ek verified friend milta hai. Din 3 par circles {1, 2} aur {3, 4} judte hain aur teen verified ho jaate hain. Chaar kabhi nahi hote.

## Samasya samjho

- Din friendship lines ka order hai.
- Din 0 kisi bhi friendship se pehle hai.
- Circle me user khud bhi hai.

> **Note:** Sawaal saare din padhne ke baad bhi jawab diye ja sakte hain, kyunki history bachi rehti hai.

## Hal tak pahuncho

### Example 1: do chhote circles

Users 1 aur 2 verified hain, 3 nahi. Din 1 par 3 aur 1 judte hain; din 2 par 1 aur 2. Sawaal (3, 1) ka jawab din 1, (3, 2) ka din 2 hai. (2, 2) ka bhi din 2.

**Kyun ye example?** Isse dikhta hai ki user ke judne se pehle ki root ki history nahi ginni chahiye.

### Brute force

Har sawaal ke liye din dobara chalao aur har din circle search karo. 30000 sawaalon ke liye bahut slow.

### Optimal

Union by size se circles jodo aur path compress mat karo. Tab tree ki height lagbhag log n rehti hai. Root ko naya child mile to din aur naya verified count save karo; child par bhi din. Sawaal `u` se shuru hota hai aur upar ke har node ki history dekhta hai, sirf us din se jab pichhla node usse juda. Counts aur din dono sirf badhte hain, to do binary search pehli sahi entry dete hain.

## Code likho

Input padho, `firstDays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:app-group-enough-verified-day-run]]

Time complexity O((m + q) log n) hai aur extra space O(n + m) hai.

Aam galti: path compression lagana, ya parent ki history din 0 se padhna.

**Merges ka tree bachao, to past search kiya ja sakta hai.**
