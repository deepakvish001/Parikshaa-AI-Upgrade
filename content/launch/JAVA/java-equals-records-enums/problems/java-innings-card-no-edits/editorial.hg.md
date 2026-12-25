## Samasya

**Aisi class kaise likhein jo runs aur naam bilkul waise hi rakhe jaise save karte waqt the?**

```text
Input     Output
3 2 4     11 2 om
1 4 6     4
om jai    11 2 om
3 0 5     11 2 om 5
4 1 1 0
5 1 dev
7 1 2 0
```

Program apna array badalta hai, mili hui copy edit karta hai aur apni list badhata hai, phir bhi innings 1 ka total 11 aur do batters hi hain. `with` total 5 wali doosri innings banata hai.

## Samasya samjho

- Field par `final` ye tay karta hai ki wo kaunsa array hai, array ke andar kya hai ye nahi.
- Do darwaze hain: constructor aur getters.

> **Note:** har badlaav ko naya object banana hota hai.

## Hal tak pahuncho

### Example 1: khula peeche ka darwaza

Array `{2, 3}` se bina copy ke innings save karo. Ab field aur caller ka variable ek hi array hain. Caller jagah 1 par `0` likhta hai, aur saved innings ka `at(1)` 3 ki jagah 0 deta hai. Constructor mein `runs.clone()` ho to dono arrays alag hain aur `at(1)` 3 hi rehta hai.

**Kyun ye example?** class mein koi setter nahi tha, phir bhi wo badal gayi.

### Brute force

Har call par data copy karke runs jodo. Sahi hai par waqt barbaad: ek lakh balls hazaaron baar judti hain.

### Optimal

Constructor mein `runs.clone()` aur `List.copyOf(batters)` lo, aur total ek baar jodo. `runs()` ek aur clone deta hai. Copy wali list badlaav se mana karti hai, isliye waise hi return ho sakti hai. `with` array clone karta hai, ek jagah badalta hai aur naya object banata hai.

## Code likho

Ek `Innings` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + n) hai aur extra space O(n) hai.

Aam galti: `runs()` se andar wala array sasta samajhkar return karna; phir caller object ke andar likh sakta hai.

**Andar copy, bahar copy, aur jagah par kabhi mat badlo.**
