## Samasya

**Wo test sawaal dhoondho jinka jawab prompt de deta hai, aur unke bina score gino.**

```text
Input
1
{"limit": 75, "callbacks": {}, "examples": [{"id": "E1", "call": "C1", "text": "White fly on cotton, what to spray?"}], "golden": [{"id": "G1", "call": "C7", "text": "white fly on cotton what to spray today", "passed": true}, {"id": "G2", "call": "C8", "text": "seed rate for onion", "passed": true}, {"id": "G3", "call": null, "text": "yellow spots in paddy", "passed": false}, {"id": "G4", "call": "C9", "text": "rain before harvest", "passed": true}]}

Output
{"clean": [2, 3], "leaks": [["G1", "E1"]], "shown": [3, 4]}
```

G1 aur E1 ke 8 words mein se 7 common hain, 75 percent se zyada, isliye wo leaked hai. Baaki teen rehte hain, aur dikhaye gaye teen pass mein se ek G1 ke saath chala jaata hai.

## Samasya samjho

- `call` batati hai ki sawaal kahan se aaya; text batata hai ki kaise poocha gaya. Leak dono mein se kisi mein bhi dikh sakta hai.
- `callbacks` mein baatcheet ki pehli call tak kai steps ho sakte hain.
- Jis example ka naam aata hai wo pehla fit hone wala hai, taaki insaan jaldi jaanch sake.

> **Note:** Common words ek mota auzaar hai. "Seed rate for onion" aur "seed rate for gram" mein paanch mein se teen words common hain, phir bhi sawaal alag hain, isliye hataane se pehle koi list dekh le.

## Hal tak pahuncho

### Example 1: ek example wala prompt, limit 60

Example kehta hai "leaf curl in chilli". "Leaf curl chilli" ke kul 4 words mein se 3 common hain, 75 percent, isliye leaked. "Chilli price" mein 5 mein se 1, 20 percent, isliye rehta hai, jab tak uski call usi baatcheet ki na ho.

**Kyun ye example?** Ismein dono wajah aati hain, aur words se ek saaf haan aur ek saaf na.

### Brute force

Ek baatcheet ki calls ko groups mein jodo, aur har sawaal ke har word ko har example ke har word se milao. Kaam karta hai, par har sawaal ke liye har example ko phir se saaf karta hai.

### Optimal

Har example ko ek baar saaf karo aur uski call se pehli call tak jao. Har sawaal ke saath bhi yahi karo, phir examples ke kram mein chalo aur pehle us example par ruko jiski pehli call barabar ho ya common words kaafi hon. Jo call hai hi nahi wo kabhi match nahi karti. Poore numbers mein milao, `100 * common` ko `limit * all` se.

## Code likho

Input padho, `find_leaks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g * e * w) per case hai aur extra space O((g + e) * w) hai.

Aam galti: Sirf bilkul barabar text dhoondhna. Ek hi kisaan ka sawaal Hindi aur English mein ek bhi word common nahi rakhta.

**Score par bharosa tabhi karo jab pata ho ki jawab prompt mein nahi the.**
