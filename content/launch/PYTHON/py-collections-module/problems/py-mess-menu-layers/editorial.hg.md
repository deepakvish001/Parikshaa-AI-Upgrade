## Samasya

**Price lists ko parton mein kaise rakhein ki upar wali jeete aur kuch copy na ho?**

```text
Input          Output
2 9            40
dal 30         20
rice 20        25
NEW            2
PUT dal 40     30
GET dal
GET rice
BASE rice 25
GET rice
COUNT
END
GET dal
```

Nayi parat mein sirf dal 40 hai. Rice base mein dhoondha jaata hai, isliye pehle 20 aur phir 25 dikhta hai. Do alag items dikhte hain. Din khatam hote hi parat hatti hai aur dal phir 30 hai.

## Samasya samjho

- `put` aur `off` sirf top parat par kaam karte hain.
- Base ka badlaav turant dikhta hai jab tak upar ki parat use dhak na de.
- Zero price bhi asli price hai.

> **Note:** base dictionary share hoti hai, kabhi copy nahi hoti.

## Hal tak pahuncho

### Example 1: aam din ke upar ek tyohaar

Base idli 15 lo. Ek din shuru karo aur idli ko 0 rakho. `GET` 0 deta hai, jo asli price hai. Base ko 18 karo: `GET` ab bhi 0 deta hai, kyunki top use dhak raha hai. `off` top wali entry hatata hai, aur agla `GET` 18 deta hai. Doosra `off` `False` deta hai, kyunki top parat ab khaali hai.

**Kyun ye example?** zero price aur dhaka hua base badlaav wahi do jagah hain jahan sada code galat hota hai.

### Brute force

Har din ke liye saare prices nayi dictionary mein copy karo. Lookup aasaan hai, par har din menu ke size jitna kharcha hota hai, aur baad ka base badlaav copies tak pahunchta hi nahi.

### Optimal

`ChainMap` dictionaries ki list rakhta hai aur unmein order se dekhta hai. `new_child()` aage ek khaali dictionary wala naya chain deta hai, aur `parents` pehli ke bina. Assign aur delete sirf pehli dictionary par hote hain, `maps[-1]` base hai, aur `len` sab mein alag keys ginta hai.

## Code likho

Ek `Menu` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * layers * n) hai aur extra space O(layers * n) hai.

Aam galti: price ko `or` se check karna, jo 0 ko missing maan leta hai.

**Jahan ek parat doosri ko dhakti hai, wahan dictionaries ko chain karo, merge mat karo.**
