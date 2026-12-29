## Samasya

**Ek customer ko batao ki uske chalte version aur aane wale version ke beech kya badlega.**

```text
Input
1
{"changes": [{"id": 71, "in": "5.8.0", "part": "cards", "kind": "fixed", "text": "Card slot beeps once"}, {"id": 83, "in": "5.9.0", "part": "all", "kind": "act", "text": "Printer paper must be 80 mm"}, {"id": 80, "in": "5.8.1", "part": "coins", "kind": "new", "text": "Takes the new 20 rupee coin"}, {"id": 84, "in": "5.9.0", "part": "passes", "kind": "new", "text": "Student passes"}, {"id": 90, "in": "5.9.1", "part": "coins", "kind": "fixed", "text": "Coin box alarm sounds once"}], "runs": "5.8.0", "goes_to": "5.9.0", "parts": ["cards", "coins"]}

Output
{"act": ["Printer paper must be 80 mm"], "fixed": [], "new": ["Takes the new 20 rupee coin"]}
```

Uski machines `5.8.0` se `5.9.0` par jaati hain. Beech ke do changes uske kaam ke hain: `5.8.1` ka sikka aur `5.9.0` ka paper size.

## Samasya samjho

- Range mein `runs` khud nahi aata, `goes_to` aata hai.
- Joda tabhi kat jaata hai jab dono hisse range mein hon.
- `act` alag rehta hai, kyunki un lines ka kaam update ki raat se pehle karna hota hai.

> **Note:** Wahi change list har customer ko alag chitthi deti hai, isliye chitthi banayi jaati hai, copy nahi ki jaati.

## Hal tak pahuncho

### Example 1: ek metro jisne do version chhod diye

Abhi `2.9.0` hai, jaana hai `2.11.0` par. `2.10.0` ka change 4 awaaz jodta hai, `2.11.0` ka change 6 use wapas leta hai, `2.10.0` ka change 5 coin box theek karta hai. Range mein 4, 5 aur 6 hain; 4 aur 6 kat jaate hain; chitthi mein ek line hai, change 5.

**Kyun ye example?** Text ki tarah milate to `2.10.0`, `2.9.0` se pehle aata aur chitthi khaali rehti.

### Brute force

Jode dhoondhne ke liye har change ko har doosre se milao. 60 changes par ek case mein 3,600 baar dekhna padta hai, jo yahan chalega par zaroori nahi.

### Optimal

Har version ko teen numbers mein badlo aur range ke changes rakho. Unki ids ek set mein daalo. Jis change ka `undoes` set mein hai, wo khud ko aur apne saathi ko hata deta hai. Baaki ko part aur `inside` se chhaano, version aur id se sort karo, aur texts teen lists mein baanto.

## Code likho

Input padho, `letter` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Har us change ko chhod dena jisme `undoes` hai. Jab purana change customer ki machines par ho, to uska wapas jaana hi sabse zaroori khabar hai.

**Chitthi wahan se likho jahan customer khada hai, sabse naye release se nahi.**
