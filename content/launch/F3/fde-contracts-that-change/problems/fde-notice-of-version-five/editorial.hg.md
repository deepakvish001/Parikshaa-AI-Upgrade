## Samasya

**Do version ke har farak ka naam do, aur har ek ke liye batao ki ye ek program usse fail ho sakta hai ya nahi.**

```text
Input
1
{"old": {"request": {"to": {"type": "text", "must": true}}, "answer": {"rake": {"type": "text", "must": true}, "kg": {"type": "whole", "must": true}}}, "new": {"request": {"to": {"type": "text", "must": true}, "note": {"type": "text", "must": false}}, "answer": {"rake": {"type": "text", "must": true}, "kg": {"type": "text", "must": true}}}, "uses": {"request": ["to"], "answer": ["rake", "kg"]}}

Output
[{"breaks": true, "change": "type", "field": "kg", "side": "answer"}, {"breaks": false, "change": "added", "field": "note", "side": "request"}]
```

Sample 1 mein do farak hain. Number ka text ban jaana nuksaan karta hai, kyunki hum use padhte hain. Nayi field jo chhodi ja sakti hai, nuksaan nahi karti.

## Samasya samjho

- Request mein railway padhti hai aur hum bhejte hain. Answer mein iska ulta hai.
- Padhne wala sakht ho to bhejne wale ko khatra; bhejne wala khula ho to padhne wale ko khatra.
- `uses` ek aam notice ko ek customer ke jawab mein badal deta hai.

> **Note:** Mr. Toppo ko sirf `breaks` wali rows milti hain. Poori list kaam ke plan mein jaati hai.

## Hal tak pahuncho

### Example 1: field `cover` dono side par, ek naye word ke saath

`cover` mein `TANK` juda. Request mein railway ab ek word zyada leti hai; hum sirf purane bhejte hain, isliye kuch fail nahi hota. Answer mein hamari screen ko `TANK` mil sakta hai, jise wo nahi jaanti: tootega, agar hum `cover` padhte hain. Agar kabhi padhte hi nahi, to nahi.

**Kyun ye example?** Ek hi change ke teen faisle nikalte hain.

### Brute force

16 rows ki table likho, side aur change se "hamesha", "kabhi nahi", "use ho to" ya "use na ho to". Phir har farak ko usme dekho. Table lambi hai, par customer ke saath line dar line check ho sakti hai.

### Optimal

Farak ek baar dhoondo, dono side par ek hi tarah, aur do baaton se faisla karo: kya bhejne wale hum hain, aur kya hum field use karte hain? Request mein sirf `added` aur `must` us program ko tod sakte hain jo field bhejta nahi.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f + w) for f fields and w words hai aur extra space O(f + w) hai.

Aam galti: "Jodna safe hai, hatana nahi" ye rat lena. Nayi must field aur answer ka naya word dono jodna hi hain, aur dono program ko rok dete hain.

**Poocho ki change kise samajhna hai, aur phir ye ki wo tum ho ya nahi.**
