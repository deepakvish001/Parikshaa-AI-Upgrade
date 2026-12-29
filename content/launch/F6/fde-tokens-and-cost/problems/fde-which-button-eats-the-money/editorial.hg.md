## Samasya

**Har call ka kharcha, wo kitni bhi gehri ho, us button par daalo jo bachche ne dabaya.**

```text
Input
1
{"calls": [{"id": 3, "parent": 1, "cost": 40}, {"id": 1, "button": "photo", "cost": 90}, {"id": 2, "button": "hint", "cost": 60}, {"id": 4, "button": "hint", "cost": 45}, {"id": 5, "parent": 4, "cost": 20}]}

Output
[{"button": "photo", "cost": 130, "per_press": 130, "presses": 1}, {"button": "hint", "cost": 125, "per_press": 63, "presses": 2}]
```

Call 3 ka apna naam nahi hai, par use `photo` ne shuru kiya. Uske saath `photo` 130 ka hai aur `hint` se aage, jo do presses mein 125 ka hai.

## Samasya samjho

- Andar ki call ka naam batata hai ki wo kya karti hai, ye nahi ki kiski wajah se hui.
- Parent log mein baad mein ho sakta hai, isliye chalne se pehle log ek baar poora padha jaata hai.
- `unknown` ko chhupaya nahi jaata: wo bada ho to pehle log theek karna hai.

> **Note:** Behtar ilaaj helper ke andar hai: har press ko ek ID do aur use har andar ki call tak pahunchao. Phir kisi ko upar chalna nahi padega.

## Hal tak pahuncho

### Example 1: ek photo jise dobara dekhna pada

`photo` 10 ka hai aur padhne wali 50 ki call shuru karta hai, jo 5 ka safety check shuru karti hai. Check do kadam upar chalta hai, padhne wali call ek kadam, aur `photo` ek press ke 65 ka hai.

**Kyun ye example?** Zyada paisa button se ek kadam neeche hai, jahan naam wali list use nahi dikhati.

### Brute force

Har press se shuru karo aur neeche ki calls layer by layer jama karo, har layer ke liye poora log padhkar. Jawab sahi hai, par 3000 calls ki chain log ko 3000 baar padhti hai.

### Optimal

Calls ko ID se dict mein daalo. Har call se upar chalo jab tak pata button, koi press, ya log mein khaali jagah na mile. Raaste ki har call ke liye jawab likh lo, taaki koi kadam dobara na chalna pade. Phir jodo aur sort karo.

## Code likho

Input padho, `spend_by_button` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) per case hai aur extra space O(n) hai.

Aam galti: Call ka apna naam use karna jab bhi wo ho. Report poori lagti hai, aur team ko aise button par bhej deti hai jo hai hi nahi.

**Paise ke peeche upar tak jao, us insaan tak jisne button dabaya.**
