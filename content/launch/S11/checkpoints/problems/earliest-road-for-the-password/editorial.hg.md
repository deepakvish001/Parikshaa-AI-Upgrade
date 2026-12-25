## Samasya

**Har suraag ke liye sadkon ki wo pehli ginti batao jis par a se b tak koi walk code c par khatam ho.**

```text
Input    Output
3 4 5    1
1 2 5    2
2 3 6    3
3 3 8    4
1 3 1    0
1 2 5
1 3 3
1 3 11
1 3 1
1 1 0
```

Sample 1 me sadak 1 aur 2 ke baad code 3 milta hai. Phir loop sadak 8 jodti hai, aur sadak 4 ek aur chakkar ki value.

## Samasya samjho

- Walk sadkein dohra sakta hai, isliye kisi bhi raaste me loops marzi se jod sakte hain.
- `t` shuru se sadkein ginta hai, isliye mumkin codes ka set sirf badhta hai.
- Suraag isliye namumkin ho sakta hai ki jagahein kabhi na judein, ya code kabhi na bane.

> **Note:** Loop tak jaakar wapas aane par wahan jaane wali sadak cancel ho jaati hai, isliye group ka koi bhi loop use ho sakta hai.

## Hal tak pahuncho

### Example 1: ek path aur ek baad ka chakkar

Teen jagah lo, sadak `1-2` mark 4, phir `2-3` mark 1, phir `1-3` mark 7. 1 se 3 tak path t = 2 par 4 XOR 1 = 5 deta hai. t = 3 par chakkar ki value 4 XOR 1 XOR 7 = 2 hai, to 5 aur 7 dono mumkin hain. Code 7 wale suraag ko t = 3 chahiye, aur code 6 wala kabhi mumkin nahi.

**Kyun ye example?** Isse dikhta hai ki chakkar raaste ko badalta nahi; wo group ke har code me ek doosri value jodta hai.

### Brute force

Har suraag ke liye sadkein ek ek karke jodo aur group dobara nikalo. Ye karib 16000 guna 20000 searches hain.

### Optimal

Connected group me a se b ke codes ek raaste ke XOR aur chakkar values ke kisi bhi XOR se bante hain: XOR basis. Size se joda gaya union-find, bina path compression, O(log n) gehra hota hai; har node ke liye judne ka time aur parent tak XOR rakho. Har group ke basis vectors apna aane ka time rakhte hain; vectors sirf judte hain, to time t ka basis wahi vectors hain jinka time t tak hai. Group judne par child ke vectors judne wale time ke saath daalo. Suraag ke liye do jagah milne tak chadho, phir aur chadho: har group me `c XOR route` reduce karo, sabse bada time lo, aur tab accept karo jab us waqt wahi group top tha.

## Code likho

Input padho, `earliestRoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:earliest-road-for-the-password-run]]

Time complexity O((m + q) · log n · (30 + log n)) hai aur extra space O(n · 30) hai.

Aam galti: Doosre group se aaye vectors ka purana time rakhna.

**Jab cheezein sirf judti hain, to har cheez ko aane ka time do aur sabse baad wali zaroori cheez poochho.**
