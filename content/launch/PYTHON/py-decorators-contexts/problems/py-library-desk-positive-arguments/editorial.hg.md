## Samasya

**Kaunsa wrapper sirf positive poore numbers wali calls ko function tak jaane deta hai?**

```text
Input               Output
3                   issued 17 to 4
issue 4 17          rejected
issue 0 9           renewed 17 for 4 by 3
renew 4 17 days=3   ran 2 out 1
```

Pehli call sahi hai aur `issue` ka lautaya text print hota hai. Doosri mein member `0` hai, isliye `ValueError` raise hoti hai aur `issue` chalta hi nahi. Teesri sahi hai, `days` naam se pass hua. To asli runs do aur ek book bahar.

## Samasya samjho

- Position wale aur naam wale dono arguments jaanchne hain.
- Mana ki gayi call koi nishaan nahi chhodti: run count aur bahar gayi books nahi badalte.

> **Note:** jo argument pass hi nahi hua, jaise default `days`, uski jaanch nahi hoti.

## Hal tak pahuncho

### Example 1: ek galat renewal

`renew(6, 2, days=True)` lo. Wrapper ko `args = (6, 2)` aur `kwargs = {"days": True}` milta hai. Wo `6` dekhta hai, pass, phir `2`, pass, phir `True`. `True` ka type `bool` hai, `int` nahi, isliye wrapper `ValueError` raise karta hai. `return fn(...)` wali line tak pahunchta hi nahi.

**Kyun ye example?** galat value naam wale argument mein chhupi hai aur `isinstance` ko number lagti hai.

### Brute force

Wahi `if` `issue` aur `renew` dono ke upar likho. Chalta hai, par har naye desk function ko wo lines phir chahiye, aur jo bhool gaya wo kuch bhi maan leta hai.

### Optimal

Decorator wo function hai jo `fn` leta hai aur naya function lautata hai. `wrapper(*args, **kwargs)` likho taaki wo koi bhi call le sake. `args` aur `kwargs.values()` par chalo; kisi value ka exact type `int` na ho, ya wo zero se badi na ho, to raise karo. Poora loop hone ke baad hi `fn` ko call karo aur uska result lautao. Har call par bas kuch steps lagte hain.

## Code likho

Input padho, `positive_only` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(q) hai.

Aam galti: `isinstance(x, int)` lagana, jo `True` maan leta hai, ya result return karna bhool jaana, jisse program `None` print karta hai.

**Pehle sab jaancho, ek baar call karo, aur result wapas do.**
