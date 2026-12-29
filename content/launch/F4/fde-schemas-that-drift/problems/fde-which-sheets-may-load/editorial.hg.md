## Samasya

**Har sheet ke liye tay karo ki load hogi ya nahi, aur karkhane ki galti ko apni galti se alag karo.**

```text
Input
1
{"contract": {"columns": [{"name": "net wt", "type": "decimal", "must": true}, {"name": "size", "type": "whole", "must": true}, {"name": "finish", "type": "text", "must": false}], "percent": 5, "together": 2}, "sheets": [{"workshop": "Asha", "columns": [{"name": "net wt", "type": "decimal"}, {"name": "size", "type": "whole"}, {"name": "finish", "type": "text"}, {"name": "tray", "type": "text"}], "rows": 100, "usual": 120, "odd": {"size": 4}}, {"workshop": "Imran", "columns": [{"name": "net wt", "type": "decimal"}, {"name": "size", "type": "whole"}], "rows": 100, "usual": 90, "odd": {"net wt": 6}}, {"workshop": "Lobo", "columns": [{"name": "size", "type": "whole"}, {"name": "finish", "type": "text"}], "rows": 40, "usual": 100, "odd": {}}, {"workshop": "Meera", "columns": [{"name": "size", "type": "text"}, {"name": "finish", "type": "text"}], "rows": 70, "usual": 70, "odd": {}}]}

Output
{"call": [["Imran", [["odd", "net wt"]]], ["Lobo", [["short", ""]]], ["Meera", [["type", "size"]]]], "held": ["Imran", "Lobo", "Meera"], "load": ["Asha"], "ours": [["lost", "net wt", 2]], "tell": [["lost", "finish", 1], ["new", "tray", 1], ["odd", "size", 1]]}
```

Chaar mein se do sheets ka `net wt` gaya, isliye wo ek hi baar hamare naam se aata hai. Lobo ko phir bhi phone jaata hai, kyunki uski sheet chhoti bhi hai, aur Meera ko size column ke liye.

## Samasya samjho

- `must` wo column hai jiski kisi report ko zaroorat hai; uske bina dikkat sirf khabar hai.
- Warning kabhi sheet ko nahi rokti, chahe kitni bhi hon.
- `ours` se ye badalta hai ki phone kise jaata hai, ye nahi ki kya load hota hai.

> **Note:** Limits contract mein hoti hain, code mein nahi. Season mein maalkin khud 5 percent ko 8 kar deti hai.

## Hal tak pahuncho

### Example 1: paanch karkhane, us din ke baad jab hamara template badla

Limit `together` 3 hai. Chaar sheets mein `size` nahi, jo `must` hai; in chaar mein se ek mein ek bhi row nahi. Khaali wali sirf `empty` ginti hai. Isliye `size` 3 sheets mein lost hai, theek utna jitna chahiye: wo hamara hai. Khaali sheet wale karkhane ko phone jaata hai.

**Kyun ye example?** Isme dono kinaare ek saath hain, theek limit par pahunchna aur wo sheet jo ginni nahi hai.

### Brute force

Saare reasons ek lambi list mein likho aur report ka har hissa use phir se padh kar banao. Baat saaf hai, par har reason har sheet ke liye naye sire se gina jaata hai.

### Optimal

Har sheet ko akele jaancho aur uski do lists rakho, stops aur warnings. Phir stops ko poori raat par gino. Jo `together` tak pahunche wo hamare hain. Ab sheets par phir chalo: koi bhi stop ho to held, koi stop hamara na ho to phone. Warnings bhi isi tarah gini jaati hain.

## Code likho

Input padho, `decide_night` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sheets · columns) per case hai aur extra space O(sheets · columns) hai.

Aam galti: Saajhe reason ko sheets se hata dena. Tab unme koi stop nahi bachta, aur chaalees sheets bina weight ke load ho jaati hain.

**Har source ko akele jaancho, phir phone uthane se pehle saajhi wajah dhoondho.**
