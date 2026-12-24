## Samasya

**Wo tukde gino jo strictly sabse neeche shuru aur strictly sabse upar khatam hon, kam se kam L matches ke.**

```text
Input         Output
6 3           6
3 5 4 6 7 8
```

Ratings 3, 5, 4, 6, 7, 8 aur L = 3 par match 4, 5 aur 6 wale ends 1, 2 aur 3 climbs dete hain. Kul 6.

## Samasya samjho

- Climb paas paas ke matches ka tukda hai.
- Dono ends strict hain: koi doosri rating unke barabar nahi ho sakti.
- `L` se chhote tukde nahi ginte.

> **Note:** Akela match kabhi nahi ginta, kyunki `L` kam se kam 2 hai.

## Hal tak pahuncho

### Example 1: beech me ek girawat

Ratings 2, 6, 4, 7 aur L = 2. Climbs hain 2 6, phir 2 6 4 7, phir 4 7. Group 6 4 aakhir me nahi chadhta aur 2 6 4, 6 se neeche khatam hota hai.

**Kyun ye example?** Isse dikhta hai ki baad ki badi value beech ke utaar chadhav samet leti hai.

### Brute force

Har start se right chalo aur ab tak ka max rakho. 100000 badhti ratings par ye paanch billion steps hain.

### Optimal

End `j` fix karo. Start us aakhri purani rating ke baad hona chahiye jo `r[j]` se badi ya barabar hai; use wall kaho. Start apne baad `j` tak ki har rating se kam bhi ho. Yahi positions rising minimum stack me hoti hain. To wall ke baad aur `j - L + 1` tak ki stack entries do binary search se gino. Wall ke liye doosra stack rakho.

## Code likho

Input padho, `countClimbs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:badminton-clean-climb-stretche-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: high stack se barabar values pop karna, ya total 32 bit me rakhna.

**Jab dono ends extreme hone chahiye, ek stack rukawat dhoondta hai aur doosra candidates rakhta hai.**
