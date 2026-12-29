## Samasya

**Aaj raat jo table copy ho sakti hai use copy karo, aur baaki har ek ke baare mein batao ki kyun nahi hui.**

```text
Input
1
{"tables": [{"name": "owners", "needs": []}, {"name": "rates", "needs": []}, {"name": "offers", "needs": ["rates"]}, {"name": "lots", "needs": ["owners"]}], "nights": [{"owners": {"mark": 40}, "rates": {"mark": 41}, "offers": {"mark": 44}, "lots": {"mark": 45}}, {"owners": {"mark": 52}, "rates": {"error": "rate '12,50' is not a number"}, "offers": {"mark": 58}, "lots": {"mark": 57}}]}

Output
{"asked": [["owners", 0], ["rates", 0], ["offers", 0], ["lots", 0]], "marks": {"lots": 45, "offers": 44, "owners": 40, "rates": 41}, "report": {"night": "good", "tables": [["owners", "ok", ""], ["rates", "ok", ""], ["offers", "ok", ""], ["lots", "ok", ""]]}}
{"asked": [["owners", 40], ["rates", 41], ["lots", 45]], "marks": {"lots": 57, "offers": 44, "owners": 52, "rates": 41}, "report": {"night": "partial", "tables": [["owners", "ok", ""], ["rates", "failed", "rate '12,50' is not a number"], ["offers", "waiting", "rates"], ["lots", "ok", ""]]}}
```

Raat 2 mein `rates` fail hoti hai. `offers` ko uski zaroorat hai, isliye wo rukti hai; `lots` ko nahi hai, isliye wo apne mark 45 se copy hoti hai.

## Samasya samjho

- Har table ka apna mark hai. Sabke liye ek mark hota to fail hui table ke changes kho jaate.
- Ek table ka fail hona aur source ka gaayab hona do alag baatein hain: doosri ke baad aur calls sirf time kharaab karti hain.
- `None` ka matlab hai "kuch naya nahi", ye nahi ki "mark nahi hai".

> **Note:** Taaze `owners` ke bina `lots` copy karna hafton tak theek lag sakta hai, jab tak kisi naye owner ka pehla lot kisi ki taraf ishaara hi na kare.

## Hal tak pahuncho

### Example 1: owners, lots aur slips, har ek ko apne se pehle wali chahiye

`owners` fail hoti hai. `lots` `owners` ke liye rukti hai. `slips` ko `lots` chahiye, jiski state waiting hai, ok nahi, isliye `slips` `lots` ke liye rukti hai.

**Kyun ye example?** Ye dikhata hai ki gadbad chain mein neeche tak jaati hai.

### Brute force

Har table ke liye uske needs mein phir se peeche jao aur poocho ki sab theek khatam hote hain ya nahi. Ye sahi hai, par wahi sawaal kai baar poocha jaata hai.

### Optimal

Tables par ek baar chalo aur har state likhte jao. Copy se pehle zaroorat wali wo pehli table dhoondo jiski state ok nahi hai. `try` sirf us ek `copy` ke aas paas lagao, har tarah ke error ke liye ek branch, aur mark tabhi save karo jab wo `None` na ho.

## Code likho

Input padho, `sync_tables` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k + d) per night for k tables and d needs hai aur extra space O(k) hai.

Aam galti: Zaroorat wali tables ke liye `state == "failed"` dekhna. Waiting table fail nahi hui, phir bhi uski rows gaayab hain.

**"Ok hai kya?" poocho, "fail hui kya?" nahi.**
