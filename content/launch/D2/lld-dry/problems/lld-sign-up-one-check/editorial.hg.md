## Samasya

**Jo checks teeno desk mein ek jaise hain unhe ek jagah do, aur naye rules wahin judne do.**

```text
Input            Output
6                ok
player asha 14   taken
coach asha 5     blocked
block ravi       fresh
player ravi 15   asha
coach meena 1
members
```

Pehli line ke baad `asha` member hai, isliye coach desk `taken` kehta hai. `block` se juda rule `ravi` ko mana karta hai, aur 1 saal wali `meena` `fresh` hai.

## Samasya samjho

- Teeno desk sirf ek line mein alag hain: unka apna check.
- Kram zaroori hai: length, members, jode hue rules, apna check.
- Club tabhi badalta hai jab sign-up ko koi mana na kare.

> **Note:** DRY matlab "do not repeat yourself": ek rule ka ek hi ghar.

## Hal tak pahuncho

### Example 1: digit wale naam ka guest

`nodigits` jodo, phir `sam4` ko 9 din ke saath guest desk par bhejo. Naam kaafi lamba hai aur naya hai. Rule `digits` kehta hai, isliye desk `long` tak pahunchta hi nahi. `samir` aur 9 din par rules chup hain, aur desk `long` kehta hai.

**Kyun ye example?** Isse dikhta hai ki kaun sa hissa shared hai aur kaun sa desk ka apna.

### Brute force

Rules ka loop `player`, `coach` aur `guest` teeno mein paste karo. Jab tak teeno copy ek jaisi rahen, output sahi hai. Ek copy bhooli to club mein side se raasta khul jaata hai.

### Optimal

Ek private method likho jo shared checks kare aur member jode. Desk apna word nikaalkar use deta hai. `Club` rules ko list mein rakhta hai, isliye rule ek baar judta hai aur kisi desk ko nahi pata ki kitne hain.

```text
  Club ----------------------> «interface» Rule
   player(name, age)    0..*    refuse(name)
   coach(name, years)            ^        ^
   guest(name, days)             |        |
   addRule(rule)              Blocked  NoDigits
   members()                  (the program's own)
   - join(name, own)
       ^ used by player, coach and guest
```

## Code likho

Ek `Club` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + r) for a sign-up hai aur extra space O(m + r) hai.

Aam galti: Sirf do purane checks bahar nikaalna aur naya loop har desk mein paste karna. Repetition turant wapas aa jaata hai.

**Ek rule badle to code mein ek hi jagah badalni chahiye.**
