## Samasya

**Ek rule ke kai versions mein se sirf wo model tak pahunche jo aaj laagu hai.**

```text
Input
1
{"day": "2026-03-14", "passages": [{"id": "C-1", "topic": "hostel/gate", "issued": "2025-06-20", "starts": "2025-07-01", "ends": null, "text": "Gates close at 9 pm."}, {"id": "C-2", "topic": "hostel/gate", "issued": "2026-01-05", "starts": "2026-01-10", "ends": null, "text": "Gates close at 10 pm."}]}

Output
{"aside": {"C-1": "older"}, "use": ["C-2"]}
```

`C-1` ko kisi ne khatam nahi kiya, isliye kaagaz par wo ab bhi laagu hai. Naya `C-2` uski jagah leta hai.

## Samasya samjho

- `use` prompt mein jaata hai. `aside` log mein, jahan office dekh sakta hai ki circular kyun nahi liya gaya.
- Tyohaar ka rule apne aap khatam hota hai, aur purana rule bina naye circular ke wapas aa jaata hai.
- Bina text wala passage bhi ek faisla hai: wo kehta hai ki ab koi rule nahi.

> **Note:** Kisi aur din ka question, "Kya main January mein late tha?", usi din ke saath yahi function maangta hai.

## Hal tak pahuncho

### Example 1: mess ka time

Din 10 June. A January mein shuru hua, B 1 se 9 June tak hai, C 1 July se. B khatam hai aur C shuru nahi hua. A akela hai, isliye wahi liya jaata hai.

**Kyun ye example?** Is din dono baad wale circulars khel se bahar hain, isliye sabse purana hi ginta hai.

### Brute force

Har passage ki dates dekho, phir baaki sab mein usi topic ka laagu aur naya wala dhoondho. 300 passages par ek question ke liye ye 90,000 comparisons hain.

### Optimal

Ek chakkar mein wo alag karo jo laagu nahi. Baaki ke liye har topic ka sabse bada `(starts, issued, place)` yaad rakho. Doosre chakkar mein jo apne topic ka sabse bada nahi, wo "older" hai.

## Code likho

Input padho, `rules_today` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: Pehle sabse naya dhoondhna aur dates baad mein dekhna. Sabse naya July mein shuru hota ho, to March mein us topic ka koi rule hi nahi bachta.

**Pehle poochho aaj kya laagu hai, uske baad hi ki sabse naya kaunsa hai.**
