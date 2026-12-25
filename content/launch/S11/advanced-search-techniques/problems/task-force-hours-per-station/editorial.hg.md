## Samasya

**Station se zyada se zyada c rakhte hue `k` constables chuno jinke total cases per total hours sabse zyada hon.**

```text
Input   Output
3 2 1   5 4
1 3 1
1 4 2
2 2 3
```

Constable 1 aur 2 me se ek hi aa sakta hai. Constable 3 ke saath choices hain `(3+2)/(1+3) = 5/4` aur `(4+2)/(2+3) = 6/5`. Pehla bada hai.

## Samasya samjho

- `s_i` station hai, `a_i` cases, `b_i` hours.
- Rate dono totals ko divide karta hai. Ye alag alag rates ka average nahi hai.
- Jawab reduced fraction hai.

> **Note:** Achhe apne rate aur bahut kam hours wala banda total rate ko thoda hi hilata hai, isliye apne rate se sort karna fail ho sakta hai.

## Hal tak pahuncho

### Example 1: do ke against ek

`k = 2` lo aur (cases, hours) `(1,1)`, `(5,6)`, `(30,50)` wale log, sab allowed. Apne rate se pehle do aate hain: `6/7`. Yahan wahi best pair hai, kyunki `31/51` aur `35/56` chhote hain.

**Kyun ye example?** Isse dikhta hai ki ek lambe hours wala banda total rate kaise neeche kheenchta hai.

### Brute force

`k` logon ka har group try karo aur limit check karo. 50000 logon par groups ki ginti bahut hi zyada hai.

### Optimal

Team rate `p/q` tak tabhi pahunchti hai jab `sum(a·q - b·p) >= 0` ho. Fixed rate par best team badi values se neeche chalti hai aur bhare stations skip karti hai; ye greedy sahi hai kyunki station limit partition rule hai. Rate 0 se shuru karo, best team banao, uska rate lo, dohrao. Rate har baar badhta hai aur optimum par rukta hai.

## Code likho

Input padho, `bestRate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:task-force-hours-per-station-run]]

Time complexity O(n log n · I), I is the few rounds of the method hai aur extra space O(n) hai.

Aam galti: search se pehle har station ko uske `c` best apne rates tak kaatna. Station ke sahi `c` log rate ke saath badalte hain.

**Ratio ko "kya koi sum zero se bada ya barabar hai" me badlo, phir us choice ko exact solve karo.**
