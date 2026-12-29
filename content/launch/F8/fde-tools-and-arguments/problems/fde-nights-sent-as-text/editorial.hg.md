## Samasya

**Value ka type tabhi theek karo jab matlab pakka ho, warna refuse karo.**

```text
Input
1
{"types": {"nights": "integer", "room": "string", "breakfast": "boolean"}, "args": {"nights": "2", "room": 204, "breakfast": true}}

Output
{"args": {"breakfast": true, "nights": 2, "room": "204"}, "changed": ["nights", "room"], "refused": []}
```

Text `"2"` number ban jaata hai aur room 204 text ban jaata hai. Breakfast sahi tha, use chheda nahi.

## Samasya samjho

- `changed` batata hai ki model ko kitni baar madad chahiye. Koi field hamesha usme ho to uska description saaf likho.
- Refuse hui field wajah ke saath model ke paas wapas jaati hai. Use chupchaap default se nahi bharte.
- Python ke conversions doosre sawaal ka jawab dete hain: "kya main isse kuch bana sakta hoon?"

> **Note:** Phone number aur room number text hain, chahe dikhte number jaise hon. Type value ke matlab se tay hota hai, shakl se nahi.

## Hal tak pahuncho

### Example 1: ek guest jise cot aur shaant room chahiye

`cots` `"1 "` hai, `quiet` `"TRUE"` hai, `floor` `"3rd"` hai. Pehla digits aur ek space hai, isliye 1. Doosra true shabd hai, isliye haan. Teesre mein letters hain, isliye `floor` refuse hota hai, chahe insaan use 3 padh leta. Do fields theek hui, ek wapas gayi.

**Kyun ye example?** Ye dikhata hai ki line kahan hai: aisa rule jo machine bol sake, na ki jo ek samajhdaar reader samajh leta.

### Brute force

Value ka JSON text dekho aur use chahiye wale form se letter by letter milao. Ye sahi hai, bas Python se type poochhne se lamba hai.

### Optimal

Pehle exact type poocho aur sahi ho to value rakho. Warna gine chune forms try karo: spaces hatakar digits, aisa decimal jo apne poore hisse ke barabar ho, integer text ke roop mein, wo do shabd. Koi form na baithe: refuse.

## Code likho

Input padho, `repair_arguments` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) per case hai aur extra space O(total length) hai.

Aam galti: `try` mein `int(value)` call karna. Ye 2.9 ko 2 kar deta hai, `True` ko 1 aur `"1_000"` ko ek hazaar maan leta hai, aur koi error kabhi nahi dikhta.

**Form theek karo, matlab kabhi nahi.**
