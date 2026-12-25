## Samasya

**Shayad-gayab cheezon ki chain par kaise chalein aur fallback sirf zarurat par chalayein?**

```text
Input           Output
6               ramu
v v1 ramu       TEMP-1
p asha in v1    TEMP-2
g asha          2
g ravi
p asha out v1
g asha
```

Asha ki entry `in` hai aur van `v1`, jiska driver ramu hai. Ravi ki entry nahi hai, to slip 1 chhapti hai. Asha ki nayi entry `out` hai, filter use hata deta hai, aur slip 2 chhapti hai.

## Samasya samjho

- Paanch cheezein gayab ho sakti hain, aur har ek ka nateeja slip hai.
- Slip chhapne se numbering badalti hai, isliye bina zarurat call dikh jaati hai.

> **Note:** `map` mein function `null` de to khaali `Optional` milta hai, error nahi.

## Hal tak pahuncho

### Example 1: bina driver wali van

Meena ki entry: `in`, van `v3`. Van `v3` driver `-` ke saath set hai. `find` Meena deta hai, filter use rakhta hai, `map` `v3` deta hai, agla `map` van deta hai, aur `map(Van::driver)` ko `null` milta hai, to chain khaali ho jaati hai aur slip chhapti hai.

**Kyun ye example?** aakhri kadi hi gayab thi.

### Brute force

Entries `ArrayList` mein rakho, har sign par purani hatao aur chal kar dhoondo. 45000 commands par ye karodon naam comparisons hain.

### Optimal

Har naam ki latest entry `HashMap` mein rakho. Lookup ko `Optional.ofNullable` se wrap karo. Phir `filter(Person::in)`, `map(Person::van)`, `map(vans::get)`, `map(Van::driver)`, aur `orElseGet(slip)`. Khaali `Optional` steps se bina chhede nikal jaata hai, isliye `null` check nahi chahiye. `orElseGet` supplier sirf khaali chain ke ant mein call karta hai.

## Code likho

Ek `Register` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `orElse(slip.get())`, jo har gate arrival par slip chhapta hai kyunki Java call se pehle arguments nikalta hai.

**Jab fallback banana mehenga ho ya kuch badalta ho, to bani value nahi, banane ka tareeka do.**
