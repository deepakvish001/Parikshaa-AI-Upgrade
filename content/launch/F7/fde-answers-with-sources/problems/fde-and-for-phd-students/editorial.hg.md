## Samasya

**Chhote question ki khaali jagah pichhli baat-cheet se bharo, aur jahan ye andaaza hota wahan wapas poochho.**

```text
Input
1
{"gap": 30, "names": {"rule": ["re-evaluation", "guest stay"], "group": ["phd", "first year"], "ask": ["fee", "last date"]}, "talk": [{"who": "student", "at": 0, "text": "What is the fee for re-evaluation?"}, {"who": "helper", "at": 1, "text": "Rs 750 a paper."}, {"who": "student", "at": 2, "text": "And for PhD?"}]}

Output
{"ask": "fee", "group": "phd", "rules": ["re-evaluation"]}
```

"And for PhD?" sirf group deta hai. Sabse naya rule re-evaluation hai, aur fee usi message mein poochhi gayi thi.

## Samasya samjho

- Teeno cheezon ki umar alag hai: group tikta hai, ask apne rule ke saath khatam hota hai.
- `choose` mein do naam hon to helper poochhta hai "Guest stay ya late entry?"; ek bhi na ho to topic poochhta hai.
- Student ke apne shabd tay karte hain, na ki wo jo helper ne chalte chalte bola.

> **Note:** Kai teams question ko model se dobara likhwati hain. Yahan ke niyam wahi hain jinse tum us likhe hue ko test karte ho.

## Hal tak pahuncho

### Example 1: do questions wala day scholar

"Form for hall ticket, final year", phir "And mess leave?", phir "The office?". State hai hall ticket, final year, form; phir mess leave, final year, kuch nahi; phir mess leave, final year, office.

**Kyun ye example?** Beech wala message dikhata hai ki ask mit jaata hai jabki group rehta hai.

### Brute force

Aakhri lambi khamoshi ke baad ke student messages jama karo. Peeche ki taraf sabse naya rule dhoondho, phir group, phir wo ask jo rule se purana na ho. Kaam karta hai, par baat-cheet kai baar padhta hai.

### Optimal

Ek baar aage chalo aur rules, group, ask aur time rakho. Lambi khamoshi ke baad state khaali karo. Bola hua rule purane rules ki jagah leta hai aur ask ko mitata hai; phir usi message ka group ya ask likha jaata hai.

## Code likho

Input padho, `stand_alone` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per case hai aur extra space O(1) hai.

Aam galti: Ask padhne ke baad use mita dena. "Fee for guest stay" mein dono ek hi message mein hain, aur fee kho jaati.

**Jo ab bhi laagu hai use saath lo, aur do cheezein fit hon to poochho.**
