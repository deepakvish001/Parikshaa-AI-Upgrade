## Samasya

**Har poochhe din ke liye duty wala monitor batao, ya Sunday par 0.**

```text
Input       Output
3 5 5       1 2 0 3 2
1 2 3 4 9
```

Din 1 Friday hai, to din 3 Sunday hai aur 0 print hota hai. Working days 1, 2 aur 4 ko monitor 1, 2 aur 3 milte hain. Din 9 tak 1 Sunday hai, to din 9 working day 8 hai, aur `(8 - 1) % 3 + 1` ki value 2 hai.

## Samasya samjho

- Din ka number weekday nahi hota. Din `1` ko weekday `w` hai.
- Sirf working days par baari aage badhti hai. Sunday ko chhod diya jaata hai.
- Din `10^18` tak ho sakta hai, to ek ek din chalna namumkin hai.

> **Note:** Remainder wo hai jo division ke baad bachta hai. Weekdays ka cycle 7 lamba hai, aur monitors ka cycle `n` lamba.

## Hal tak pahuncho

### Example 1: Saturday se shuruaat

2 monitors lo aur `w = 6`. Din 1 Saturday hai, monitor 1 ko milta hai. Din 2 Sunday hai aur 0 print hota hai. Din 3 Monday hai, doosra working day, to monitor 2 ko milta hai.

**Kyun ye example?** Shuru ke turant baad Sunday aata hai. Isse dikhta hai ki us din baari aage nahi badhni chahiye.

### Brute force

Din 1 se poochhe din tak chalo aur weekday aur baari saath badhao. `10^18` ke paas wale din ke liye ye kabhi khatam nahi hota. Poore weeks, har ek me 6 working days, ek saath chhodna kaafi madad karta hai.

### Optimal

Monday ko 0 maano. Din `d` ka weekday `(w - 1 + d - 1) mod 7` hai, to wo Sunday tabhi hai jab `d + w - 1`, 7 ka multiple ho. `w - 1` 0 se 6 ke beech hai, isliye din 1 se `d` tak Sundays `(d + w - 1) // 7` hain. Ise `d` se ghatao to `k` working days milte hain. Monitor `(k - 1) % n + 1` hai: 1 ghatao, remainder lo, 1 jodo, to numbers 1 se `n` tak chalte hain.

## Code likho

Input padho, `dutyStudents` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-sunday-off-duty-roster-run]]

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `k % n` likhna, jo monitor `n` ke liye 0 deta hai. Doosri galti `10^18` ko floating number me rakhna hai.

**Cycle me pehle 0 se shuru karo, remainder lo, phir wapas shift karo.**
