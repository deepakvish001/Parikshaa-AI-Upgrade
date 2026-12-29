## Samasya

**Class ko theek ek object do, aur ek hi darwaza jisse sabko wo mile.**

```text
Input                   Output
5                       dark
set office theme dark   none
get gate theme          2
get gate lang
set gate lang hindi
count gate
```

Gate office ke theme set karne ke baad maangta hai. Use wahi object milta hai, isliye `dark` padhta hai, aur uski apni setting se do keys ho jaati hain.

## Samasya samjho

- Static field class ka hai; settings object ki hain.
- `getInstance()` sirf ek baar kuch banata hai. Uske baad bas return karta hai.
- "Same object" "same content" se zyada hai: program khud objects ko milata hai.

> **Note:** Is shape ko singleton kehte hain.

## Hal tak pahuncho

### Example 1: hostel ka notice board

Room 4 board maangta hai aur `dinner` par `none` padhta hai. Room 9 maangta hai aur `dinner poha` likhta hai. Room 4 apne paas wale board ko phir dekhta hai aur `poha` padhta hai.

**Kyun ye example?** Room 4 ne badlaav se pehle maanga tha, aur copy wahin pakdi jaati hai.

### Brute force

Har desk apna config banaye aur har badlaav baaki sab mein copy kare. Jab tak kisi ko saare desk yaad hain, chalta hai. Naya desk aaya ya ek copy bhooli, to do desk alag baat bolte hain.

### Optimal

Apne objects ki ginti class khud sambhalti hai, kyunki sirf wahi kar sakti hai: constructor private hai aur ek object static field mein hai. Pehla `getInstance()` field bharta hai, baaki sab use return karte hain. Settings us object ke aam field hain, isliye kuch idhar udhar le jaana nahi padta.

```text
  desk office ---+
                 |      +---------------------------+
  desk gate   ---+----> | AppConfig                 |
                 |      | - one: AppConfig (static) |
  desk lab    ---+      | - values: key -> value    |
                        | + getInstance() (static)  |
                        | + set, get, count         |
                        +---------------------------+
```

## Code likho

Ek `AppConfig` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(k) hai.

Aam galti: Settings ko static banana par har baar naya object dena. Values to milti hain, par objects kai hain, aur jis field ko koi static banana bhool gaya wo ab shared nahi raha.

**Ek static field, ek private constructor, ek method jo wahi object return kare.**
