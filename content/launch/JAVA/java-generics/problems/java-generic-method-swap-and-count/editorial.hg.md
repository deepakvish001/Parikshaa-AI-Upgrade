## Samasya

**Kaunse do methods kisi bhi reference type ke array mein swap aur count kar sakte hain?**

```text
Input             Output
3 3               2
ravi meena ravi   2
500 7 500         ravi meena ravi
count 1 ravi      7 500 500
swap 2 1 2
count 2 500
```

Do jagah `ravi` hai. Rack ki jagah 1 aur 2 swap karne se 500 khisakta hai par 500 ki ginti nahi badalti.

## Samasya samjho

- Commands jagah `1` se ginte hain; tumhare methods ko `0` wale index milte hain.
- `int[]` `T[]` mein fit nahi hota, isliye rack `Integer[]` hai.

> **Note:** `count` value poochta hai, wahi object hona nahi.

## Hal tak pahuncho

### Example 1: dohraya hua costume

Rack 900, 4, 900 hai. 900 ka `count` teen jagah dekhta hai: pehli aur teesri uske barabar hain, jawab 2. `swap(rack, 0, 1)` 900 ko bacha kar rakhta hai, index 0 mein 4 likhta hai aur index 1 mein bacha hua 900.

**Kyun ye example?** bachayi copy ke bina dono jagah 4 hota.

### Brute force

`swapNames`, `swapNumbers`, `countNames` aur `countNumbers` likho. Type chhod kar bodies ek jaisi hain, to har badlav do baar karna padta hai.

### Optimal

Return type se pehle `<T>` lagao. Compiler arguments se `T` samajh leta hai, to caller sirf `swap(names, 0, 1)` likhta hai. Swap ek `T` variable se karo. Count loop aur `item.equals(wanted)` se karo, jise `String` aur `Integer` dono value se define karte hain.

## Code likho

Input padho, `swap` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(1) hai.

Aam galti: `==` use karna. Chhote numbers par sahi lagta hai, kyunki Java -128 se 127 tak ke `Integer` objects dobara use karta hai, aur phir 500 par ya input se padhe naamon par fail hota hai.

**Method se pehle ek `<T>`, aur values ke liye `equals`.**
