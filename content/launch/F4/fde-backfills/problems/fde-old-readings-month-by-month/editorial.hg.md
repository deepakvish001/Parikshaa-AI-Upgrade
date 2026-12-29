## Samasya

**Period ko itni kam requests mein kaato jitni archive maanta ho, koi din chhoote nahi aur koi do baar aaye nahi.**

```text
Input                                                      Output
2                                                          [["2025-04-03", "2025-04-07"], ["2025-04-07", "2025-04-11"], ["2025-04-11", "2025-04-13"]]
{"first": "2025-04-03", "last": "2025-04-12", "days": 4}   [["2025-06-30", "2025-07-01"]]
{"first": "2025-06-30", "last": "2025-06-30", "days": 7}
```

Case 1 mein period 10 din ka hai, isliye requests 4, 4 aur 2 din ki hain. Case 2 mein ek din aisi request banta hai jo agle din khatam hoti hai.

## Samasya samjho

- Officer ka `last` wo din hai jo unhe chahiye; archive ka `to` wo din hai jise wo chhod deta hai.
- Request apni lambai se, mahine se ya period ke ant se chhoti ho sakti hai.
- Jahan ek request khatam hoti hai wahin agli shuru hoti hai, isliye beech mein koi din nahi girta.

> **Note:** Aisi chhoti requests se ruka hua load aage badhana bhi sasta ho jaata hai.

## Hal tak pahuncho

### Example 1: February ke aakhri din

26 February se 3 March 2025, `days` 5. Period ke baad wala din 4 March hai. 26 February se paanch din 3 March par khatam hote, par mahina 1 March par khatam hai, isliye request 26 February se 1 March hai. 1 March se period pehle khatam hota hai: 1 March se 4 March.

**Kyun ye example?** Dono requests ko alag alag limit kaat rahi hai.

### Brute force

Har din likho aur use khule group mein daalo jab tak group mein jagah ho aur mahina wahi ho. Har din ek baar dekha jaata hai, kuch saalon ke liye theek hai, par bahut saare office aur lambe period ho to faltu kaam hai.

### Optimal

Pehle din par khade ho. Agla ant teen dinon mein sabse chhota hai: ye din plus `days`, agle mahine ka pehla din, aur `last` ke baad wala din. Request likho, uske ant par koodo, aur period khatam hone tak dohrao.

## Code likho

Input padho, `cut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r) per case, r requests hai aur extra space O(r) hai.

Aam galti: Officer ka `last` seedha `to` bana dena. Sab sahi dikhta hai, aur naye system mein period ka aakhri din gayab hota hai.

**"Us din ko milakar" ko "us din se pehle tak" mein ek hi baar badlo, darwaze par, andar phir kabhi nahi.**
