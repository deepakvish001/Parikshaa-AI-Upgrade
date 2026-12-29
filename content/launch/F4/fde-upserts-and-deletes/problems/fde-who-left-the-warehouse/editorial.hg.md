## Samasya

**Ek site ki poori list se pata karna ki wahan kaun naya hai, kaun wapas aaya, aur kaun chala gaya.**

```text
Input
1
{"table": [{"site": "Bhiwandi", "code": "B-1", "by_hand": false, "saved_at": 50, "gone": false}, {"site": "Bhiwandi", "code": "B-2", "by_hand": false, "saved_at": 50, "gone": false}, {"site": "Bhiwandi", "code": "B-3", "by_hand": false, "saved_at": 40, "gone": true}], "listing": {"site": "Bhiwandi", "made_at": 120, "codes": ["B-1", "B-3", "B-4"]}}

Output
{"back": ["B-3"], "gone": ["B-2"], "new": ["B-4"]}
```

`B-4` ki row nahi hai, `B-3` par gone ka nishaan tha, aur `B-2` list mein nahi hai.

## Samasya samjho

- List mein na hona tabhi kuch kehta hai jab list mein ho sakte the.
- `new` ye poochta hai ki is site par row hai ya nahi, ye nahi ki use dekha ja sakta hai ya nahi.
- `gone` ke nishaan wali row doosri baar report nahi hoti.

> **Note:** List ki umar us waqt se hai jab wo likhi gayi, us waqt se nahi jab tum use load karte ho. Isliye client ko `made_at` bhejna chahiye, ya tumhe likhna chahiye ki list kab maangi thi.

## Hal tak pahuncho

### Example 1: worker jo list ke raaste mein hote hue judi

List minute 120 par likhi gayi. 130 par ek worker judti hai, aur live message uski row save karta hai. 180 par hum list load karte hain, aur wo usmein nahi hai. Uski row 120 ke baad save hui, isliye list uske baare mein chup hai, aur wo rehti hai.

**Kyun ye example?** Ismein sab kuch sahi hai, list, message aur table, aur seedha comparison phir bhi use hata deta.

### Brute force

Har code ke liye table aur list dono par chalo. Dono 400 hon to theek hai, 40,000 hon to nahi.

### Optimal

List ke codes ka set aur is site ki rows ka dict banao. Set ke jin codes ki row nahi, wo new hain. Phir rows par chalo, haath se type hui ya baad mein save hui rows chhodo, aur nishaan ko list se milao.

## Code likho

Input padho, `compare` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r + c) per case hai aur extra space O(r + c) hai.

Aam galti: Baad wali rows ko pehle hi nikaal dena aur bache hue se milana. Jo worker list mein bhi hai aur baad wali row mein bhi, wo tab naya lagta hai aur use doosri row mil jaati hai.

**Gayab naam ko "gone" maanne se pehle poocho ki list use jaan bhi sakti thi ya nahi.**
