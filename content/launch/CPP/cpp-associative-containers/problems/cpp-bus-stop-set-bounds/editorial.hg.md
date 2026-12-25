## Samasya

**Stops khulte aur band hote rahein, tab kisi point ke aas paas ke stops kaise nikaalein?**

```text
Input   Output
5       25 25 10
1 10    -1 -1 40
1 25    3
1 40
3 18
3 45
```

Khule stops 10, 25, 40 hain. 18 par aage wale dono sawaal 25 dete hain aur peeche wala stop 10 hai. 45 par dono iterators `end()` hain, aur wahan se ek kadam peeche 40 hai.

## Samasya samjho

- `hereOrAhead` theek `x` wale stop ko ginta hai; `ahead` aur `behind` nahi.
- Jawab na ho to `-1`, `end()` ko kabhi padhna nahi.

> **Note:** do baar kholo aur ek baar band karo to stop band hi rehta hai.

## Hal tak pahuncho

### Example 1: stop par khade ho

2, 6 aur 9 kholo, aur 6 par khade ho. `lower_bound(6)` 6 par point karta hai, to `hereOrAhead` 6 hai. `upper_bound(6)` 9 par hai, to `ahead` 9 hai. `lower_bound(6)` se ek kadam pehle 2 hai, to `behind` 2 hai.

**Kyun ye example?** dono bounds tabhi alag hote hain jab `x` khud ek stop ho.

### Brute force

Har passenger ke liye har stop dekho. 40000 stops aur 40000 passengers par ye hazaar million se zyada checks hain.

### Optimal

`set` ek sorted tree hai. Uske member functions `lower_bound` aur `upper_bound` root se jawab tak lagbhag 16 steps mein pahunchte hain. `lower_bound` pehli aisi value par rukta hai jo `x` se chhoti nahi, isliye usse theek pehle wali value `x` se chhoti sabse badi hai; `prev` se peeche jao, par tabhi jab iterator `begin()` na ho. Jawab na ho to iterator `end()` hota hai, jise padhna mana hai.

## Code likho

Ek `Route` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q log q) hai aur extra space O(d) hai.

Aam galti: `std::lower_bound(s.begin(), s.end(), x)` likhna. Value sahi deta hai par ek ek node karke chalta hai.

**Ordered set se uske bounds usi ke member functions se poochho.**
