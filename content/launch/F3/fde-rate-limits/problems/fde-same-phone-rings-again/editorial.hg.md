## Samasya

**Har ask par tay karo ki pichhle `span` seconds mein phone par zyada calls ho chuki hain ya nahi.**

```text
Input
1
{"most": 2, "span": 600, "events": [{"at": 100, "phone": "9812300001"}, {"at": 160, "phone": "9812300001"}, {"at": 300, "phone": "9812300001"}, {"at": 300, "phone": "9812300002"}]}

Output
[0, 0, 400, 0]
```

100 aur 160 ki do calls se phone bhar jaata hai. Purani wali 700 par nikalti hai, isliye 300 wala ask 400 rukta hai.

## Samasya samjho

- Rule phone ka hai, office ka nahi, isliye saare offices ka ek hi gate hai.
- `ask` haan kahe to call khud note karta hai.
- Dropped call list ke beech mein ho sakti hai; baaki wahin rehti hain.

> **Note:** Kai servers hon to ye list ek saajhi jagah par honi chahiye, warna har server apni `most` calls hone dega.

## Hal tak pahuncho

### Example 1: das minute ki baarish

`most` 3, `span` 600, calls 0, 200, 500 par. 590 ka ask 10 rukta hai. 600 par second 0 wali call nikal jaati hai aur phone bajta hai. Uske baad agla khaali second 800 hai.

**Kyun ye example?** Har das minute par nayi hone wali ginti mein 590 ki teen aur 600 ki teen calls, sab baj jaati.

### Brute force

Sab kuch rakho aur har ask par phir se gino. Hazaaron phones se list lambi hoti hai aur har jawab dheema.

### Optimal

Har phone ke liye seconds ki list rakho. Ask par wo hatao jo `span` ya zyada second purane hain. `most` se kam bache to `now` note karo aur `0` kaho. Warna list ka pehla sabse purana hai, aur wo apne second plus `span` par nikalta hai.

## Code likho

Ek `CallGate` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(most) per event hai aur extra space O(phones · most) hai.

Aam galti: Refuse hue asks ko bhi note karna. Offices har thode second mein phir poochte hain, list kabhi khaali nahi hoti, aur dam khulne par kisaan ko kuch pata nahi chalta.

**Sirf ginti nahi, calls khud yaad rakho.**
