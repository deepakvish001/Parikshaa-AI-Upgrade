## Samasya

**Wo sabse der wala minute nikalo jab village 1 se nikal kar time T tak village n pahunch sakein.**

```text
Input           Output
3 3 100         80
1 2 10 0 100
2 3 10 30 100
1 3 50 60 90
```

Ulta chalne par village 3 ka minute 100 hai, village 2 ko 90 aur village 1 ko 80 milta hai. Seedhi road reject hoti hai kyunki uski latest entry uske khulne se pehle hai.

## Samasya samjho

- Road par minute `s` par tabhi ghus sakte hain jab `open ≤ s` aur `s + len ≤ close` ho.
- Village me rukna free hai, isliye jaldi pahunchna kabhi problem nahi.
- Jab minute 0 se koi start kaam na kare to jawab `-1` hai, aur `n` 1 ho to `T`.

> **Note:** Rukna allowed hai, isliye agar kisi village se kisi minute par kaam ban sakta hai, to usse pehle ke har minute par bhi banega.

## Hal tak pahuncho

### Example 1: der se khulne wala gate

`T = 100` lo, 5 minute ki road 1-2 jo 0..20 me khuli hai, aur 5 minute ki road 2-3 jo 80..100 me khuli hai. Village 3 se road 2-3 ki latest entry 95 hai. Village 2 par minute 95 se, road 1-2 20 par band ho jati hai, to latest entry 15 hai. Meera 15 par nikalti hai aur village 2 me rukti hai.

**Kyun ye example?** Jawab pehle gate se aata hai, deadline se nahi, aur beech me wo kaafi der rukti hai.

### Brute force

Har village ka latest minute rakho aur saari roads par baar baar jao jab tak kuch na badle. 20000 villages ki chain me karib 20000 rounds lagte hain, yaani 400 million checks.

### Optimal

Har village ke liye `late` rakho, yaani wahan hone ka latest minute. `late[n] = T` rakho. Road se `v` se peeche `u` par value `min(close, late[v]) - len` hai, aur tabhi ginti hai jab wo `open` se kam na ho. Road se jaane par minute kabhi bada nahi hota, isliye sabse badi adhuri value final hai. Baaki kaam max-heap karta hai.

## Code likho

Input padho, `latestStart` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:latest-start-before-hill-gates-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: `min(close, late[v] - len)` likhna. Tab gate band hone se theek pehle ghusna allowed ho jata hai aur walk band road par hoti hai.

**Jab start time pata na ho aur end time tay ho, to end se search karo.**
