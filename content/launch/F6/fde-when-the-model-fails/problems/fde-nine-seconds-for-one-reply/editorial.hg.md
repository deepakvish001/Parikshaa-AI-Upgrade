## Samasya

**Ek tay time ko steps ki chain mein aise baanto ki zaroori steps ko unka hissa hamesha mile.**

```text
Input
2
{"deadline": 9000, "waited": 0, "steps": [{"name": "find_bag", "limit": 2000, "least": 500, "must": true, "takes": 800, "ok": true}, {"name": "model", "limit": 5000, "least": 2000, "must": true, "takes": 3000, "ok": true}, {"name": "polite", "limit": 2000, "least": 1000, "must": false, "takes": 2500, "ok": true}]}
{"deadline": 9000, "waited": 0, "steps": [{"name": "find_bag", "limit": 2000, "least": 500, "must": true, "takes": 100, "ok": false}, {"name": "model", "limit": 5000, "least": 2000, "must": true, "takes": 3000, "ok": true}]}

Output
{"at": 5800, "end": "done", "ran": [["find_bag", 2000], ["model", 5000], ["polite", 2000]]}
{"at": 100, "end": "failed", "ran": [["find_bag", 2000]]}
```

Case 1 mein kisi ko time kam nahi padta. Case 2 mein ek zaroori step fail hota hai, aur baaki chain bekaar ka kaam hoti.

## Samasya samjho

- Deadline passenger ki hai, isliye queue ka time bhi ginta hai.
- `limit` hume ek atke hue step se bachata hai, deadline passenger ko un sabse.
- Optional step kabhi wo time na le jo zaroori step ko chahiye.

> **Note:** Bacha hua time us service ko bhi bhejo jise call karte ho. Tab wo aisi reply par kaam band kar degi jiska koi intezaar nahi kar raha.

## Hal tak pahuncho

### Example 1: dheemi shaam ki ek chhoti chain

Deadline 4000, waited 500. Step A must, limit 3000, least 300; step B optional, limit 1000, least 600; step C must, limit 2500, least 2000. A ko min(3000, 4000 − 500 − 2000) = 1500 milte hain aur wo 1200 leta hai. 1700 par B ko 300 mil sakte hain, 600 se kam, isliye wo chhod diya jaata hai. C ko 2300 milte hain.

**Kyun ye example?** Ye teeno nateeje dikhata hai: ek step ko kam mila, ek chhoda gaya, aur ek ko apne least se zyada mila.

### Brute force

Steps ke times se kaagaz par nikalo, aur har step ke liye baad ki zaroorat phir se jodo.

### Optimal

Saare zaroori steps ka `least` ek baar jodo. Zaroori step ki baari aaye to uska apna hissa ghata do. Uske limit aur abhi khaali time mein se chhota do, aur shuru karne se pehle use uske `least` se milao. Ghadi har baar naye sire se dekhi jaati hai.

## Code likho

Input padho, `run_chain` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) per case hai aur extra space O(1) hai.

Aam galti: Saare hisse shuruaat mein hi tay kar dena. Tab jaldi khatam hua step apna time kisi ko nahi deta.

**Timeout steps ke liye hain, deadline us insaan ke liye jo intezaar kar raha hai.**
