## Samasya

**Bag par fit hone wala pehla rule dhoondho aur uska sentence bharo.**

```text
Input
1
{"rules": [{"name": "found", "when": {"status": "found"}, "say": "Your bag {tag} is at {city}."}, {"name": "moving", "when": {"status": ["loaded", "in_transit"]}, "say": "Your bag {tag} is on its way."}, {"name": "desk", "when": {}, "say": "Please show your tag at the bag desk."}], "bags": [{"status": "found", "tag": "XK4471", "city": "Pune"}, {"status": "in_transit", "tag": "XK0090", "city": "Leh"}, {"status": "missing", "tag": "XK0112"}]}

Output
[{"rule": "found", "text": "Your bag XK4471 is at Pune."}, {"rule": "moving", "text": "Your bag XK0090 is on its way."}, {"rule": "desk", "text": "Please show your tag at the bag desk."}]
```

`found` aur `moving` status se fit hote hain. Teesra bag `missing` hai, jiski baat koi rule nahi karta, isliye `desk` bolta hai.

## Samasya samjho

- Rule ke do test hain: uski sharten, aur uski jagah.
- Gayab aur `None` ek hi baat hai, aur `0` kuch aur hai.
- Sheet ka kram customer ki marzi ka hissa hai.

> **Note:** Rule ka naam log karo. Agli baar sab band ho to Farida dekh legi ki passengers ko kaunsa sentence sabse zyada mila, aur use behtar likhegi.

## Hal tak pahuncho

### Example 1: bag mil gaya, par kahan mila ye kisi ne type nahi kiya

Sheet kehti hai `found` → "It is at {city}", phir `found` → "We have it, wait for our call", phir desk. Status `found` aur bina city wale bag par pehle rule ki shart poori hai, par uski jagah khaali hai. Doosre rule ki shart poori hai aur usme koi jagah nahi, isliye wahi jawab deta hai.

**Kyun ye example?** Ye dikhata hai ki customer poore sentence ke neeche ek sambhla hua sentence likh deta hai, aur sheet mein alag shart nahi chahiye.

### Brute force

Bag se khaali fields hatao, jo sentence bhar sakte ho sab bharo, aur pehla lo jiski sharten bhi poori hon.

### Optimal

Rules par upar se neeche chalo. `bag.get(field)` dono tarah ke khaali par `None` deta hai, isliye ek hi comparison value aur `None` dono ke liye chalta hai; list ke liye `in` chahiye. Phir saari jagah nikalo aur har ek ki value `is not None` se dekho. Ek hi `re.sub` se bharo, taaki value ka text kabhi jagah na samjha jaaye.

## Code likho

Input padho, `rule_answer` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(r · s) per bag hai aur extra space O(s) hai.

Aam galti: Pehle bhar dena aur theek hone ki ummeed karna. "Your bag is at None" seedhe "Please come to the desk" se bura hai.

**Aakhri step simple ho sakta hai, par galat kabhi nahi hona chahiye.**
