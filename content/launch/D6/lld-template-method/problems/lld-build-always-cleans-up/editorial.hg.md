## Samasya

**Chaar steps kram se chalao, jo kism skip karna chahe use skip karo, aur kuch bhi ho, safaai karo.**

```text
Input                 Output
3                     compile test pack clean ok
library               compile pack clean ok
quick                 compile pack clean ok
script fetch,test -
```

Library build teen steps aur safaai jodta hai. Quick build `test` chhod deta hai. Script `fetch` aur `test` chhod deta hai.

## Samasya samjho

- `skips` kism se ek sawaal hai. Kab poochhna hai, ye base class tay karti hai.
- `clean` steps ki list mein nahi hai, kyunki use skip nahi hona chahiye.
- Result ek word hai, aur use pehla failure tay karta hai.

> **Note:** Kism batati hai ki step mein kya hota hai. Safaai hogi ya nahi, ye wo kabhi nahi batati.

## Hal tak pahuncho

### Example 1: school ke timetable app ka raat wala build

`compile` chalta hai, `test` throw karta hai. Loop `failed-test` rakhta hai aur rukta hai, isliye `pack` call nahi hota. `clean` bhi throw karta hai, kyunki ek folder lock hai. Result `failed-test` hi rehta hai.

**Kyun ye example?** Result padhne wale ko wajah chahiye, aur lock hua folder wajah nahi hai.

### Brute force

Har kism mein ek run likho, har jaldi wale return se pehle safaai ke saath. Chaar steps ke saath bahar jaane ke paanch raaste hain, aur jis din ek step judta hai, unme se ek par safaai nahi hoti.

### Optimal

Kram ko `Build` ke ek method mein rakho. Loop poochhta, call karta aur catch karta hai, aur har raasta uske baad wali lines par pahunchta hai, jahan `clean` apne catch ke saath khada hai. Jo steps kam kism ko chahiye unka default khaali hai, isliye `QuickBuild` ek chhota sa method hai. `run` koi field nahi rakhta, isliye doosra run naye sire se shuru hota hai.

```text
     Build «abstract»
     run()                      the fixed order, clean() last
     compile(), pack()          must be written
     fetch(), test(), clean()   hooks that do nothing
     skips(step)                hook that says no
        ^               ^             ^
        |               |             |
     LibraryBuild    ScriptBuild   ChangedBuild
        ^            (the program's)
        |
     QuickBuild   skips(test)
```

## Code likho

Ek `Build` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a run hai aur extra space O(1) hai.

Aam galti: Pehle plan banana, jisme saare skips pehle step se pehle hi poochh liye. Saaf dikhta hai, par jo kism `compile` mein kuch seekhti hai wo jawab pehle hi de chuki hai.

**Kism ko steps bharne aur skip karne do, par safaai ka vaada base class mein rakho.**
