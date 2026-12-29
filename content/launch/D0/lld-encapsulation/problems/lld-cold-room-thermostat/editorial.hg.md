## Samasya

**Temperature ko badalne wali seemaon ke andar rakho, aur sirf wo readings gino jo bahar thi.**

```text
Input           Output
7               2
room milk 2 8   yes
now milk        no
read milk 5     8
read milk 11    no
now milk        2
read milk -1
bad milk
```

5 waisa hi rakha jaata hai. 11 se 8 aur -1 se 2 banta hai, aur dono gine jaate hain, isliye ginti 2 hai.

## Samasya samjho

- Temperature har call ke baad seema ke andar hona chahiye, sirf reading ke baad nahi.
- Galat reading ek baar gini jaati hai, jab wo aati hai. Seema badalna reading nahi hai.
- Har room ki apni ginti hai.

> **Note:** Ek chhota chhupa method dono callers ke liye seema wala kaam kar sakta hai.

## Hal tak pahuncho

### Example 1: dahi ka room

Seemaein 1 aur 6 hain, isliye room 1 se shuru hota hai. Reading 7 aayi to 6 rakha jaata hai aur ginti 1 hai. Seemaein 2 aur 4 hoti hain: 6 se 4 ho jaata hai aur ginti 1 hi rehti hai. Seemaein phir 1 aur 6 hoti hain: temperature ab bhi 4 hai.

**Kyun ye example?** Isse dikhta hai ki rakhi hui value khud badalti hai, aur ginti sirf reading ki hoti hai.

### Brute force

Sensor jo bole wahi rakho aur `current()` ke andar seema mein laao. Seema na badle to kisi ko fark nahi dikhta. Seema badalte hi purana 7 phir zinda ho jaata hai, jabki wo kab ka mana ho chuka tha.

### Optimal

Seemaein, temperature aur ginti chhupao. Ek private helper value ko seema ke andar laata hai. `read` use nayi reading ke saath call karta hai, aur reading achhi tabhi thi jab wo bina badle nikli. `setLimits` dekhta hai ki jodi theek hai, use rakhta hai, aur wahi helper pehle se rakhe temperature ke saath call karta hai. Niyam ek hi jagah likha hai, aur `current()` sirf ek number lautata hai jo pehle se sahi hai.

```text
  the program          Thermostat
  many rooms  ----->   - low, high     (hidden)
                       - temperature   (hidden)
                       - bad           (hidden)
                       -------------------------------
                       read, setLimits
                       current, badReadings
                       always: low <= temperature <= high
```

## Code likho

Ek `Thermostat` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(1) for a room hai.

Aam galti: `setLimits` ko do fields ka seedha setter samajhna. Tab temperature agli reading aane tak nayi seemaon ke bahar pada rehta hai.

**Jab niyam kai fields ko jodta ho, to unme se kisi ko bhi badalne wala har method niyam ko theek kare.**
