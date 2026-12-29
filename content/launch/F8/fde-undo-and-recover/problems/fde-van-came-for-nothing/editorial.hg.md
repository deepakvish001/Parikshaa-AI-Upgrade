## Samasya

**Har step karo, ya jo ho chuka hai use wapas lo aur wajah batao.**

```text
Input
2
{"steps": [{"tool": "read_order", "arg": "R-310", "undo": null}, {"tool": "hold_item", "arg": "sofa S-4", "undo": "release_item"}, {"tool": "book_lift", "arg": "Tue 10-12", "undo": "cancel_lift"}], "refuse": [{"tool": "book_lift", "arg": "Tue 10-12", "why": "the lift is taken"}]}
{"steps": [{"tool": "hold_item", "arg": "bed B-2", "undo": "release_item"}, {"tool": "book_van", "arg": "Wed 16-18", "undo": "cancel_van"}], "refuse": []}

Output
{"calls": [["read_order", "R-310"], ["hold_item", "sofa S-4"], ["book_lift", "Tue 10-12"], ["release_item", "K-2"]], "result": {"done": false, "failed": "book_lift", "why": "the lift is taken"}}
{"calls": [["hold_item", "bed B-2"], ["book_van", "Wed 16-18"]], "result": {"done": true, "failed": null, "why": null}}
```

Case 1 mein sirf hold wapas jaana hai, aur wo apne number `K-2` se wapas jaata hai, "sofa S-4" shabd se nahi.

## Samasya samjho

- `ref` jawab se aata hai. Uske bina koi sahi van cancel nahi kar sakta.
- Mana hue step ne kuch nahi badla, isliye uska undo nahi hai.
- Jo step sirf padhta hai uske liye undo ki zaroorat nahi.

> **Note:** Stock system, van company aur building ke office ke upar koi ek bada transaction nahi hota. Uski jagah undo ki list kaam karti hai.

## Hal tak pahuncho

### Example 1: ek student ke liye bed aur gadda

Bed `K-1` par hold hua, gadda `K-2` par, van mana ho gayi. List mein do pairs hain. Uske ant se: `K-2` release, phir `K-1` release.

**Kyun ye example?** Dono hold ek hi tool se hue, aur sirf pairs unhe alag rakhte hain.

### Brute force

Pehle dekho kaunsa step mana hoga, phir calls ki poori list likh do. Kaagaz par ye sahi hai, par kaam par poochhne se pehle inkaar kisi ko pata nahi hota.

### Optimal

Steps par chalo. `ok` true wale har jawab ke baad undo aur `ref` ek list mein jodo. Pehle inkaar par list ke ant se undo call karo aur wajah return karo. Inkaar na aaye to list ki zaroorat hi nahi padti.

## Code likho

Input padho, `run_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) per case hai aur extra space O(s) hai.

Aam galti: Jis kram mein kiya usi kram mein wapas lena. Baad ke steps pehle walon par tike hote hain: sofa pehle release karo to kuch der ke liye van us sofa ke liye book hai jo koi aur customer le sakta hai.

**Agla kadam badhane se pehle likh lo ki wapas kaise aana hai.**
