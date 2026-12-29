## Samasya

**Ek dict ko field rules ki list se milao aur har field ki pehli galti batao.**

```text
Input
2
{"request": {"kind": "flight", "travellers": "two", "class": "cheap"}, "fields": [{"name": "kind", "type": "text", "required": true, "allowed": ["flight", "train"]}, {"name": "travellers", "type": "whole", "required": true, "min": 1, "max": 9}, {"name": "class", "type": "text", "required": false, "allowed": ["economy", "business"]}, {"name": "to", "type": "text", "required": true}]}
{"request": {"travellers": 40, "to": "Leh"}, "fields": [{"name": "travellers", "type": "whole", "required": true, "min": 1, "max": 9}, {"name": "to", "type": "text", "required": true}, {"name": "class", "type": "text", "required": false}]}

Output
[{"field": "travellers", "problem": "wrong type"}, {"field": "class", "problem": "not allowed"}, {"field": "to", "problem": "missing"}]
[{"field": "travellers", "problem": "out of range"}]
```

Teen fields mein galti hai aur har ek ek hi baar batayi jaati hai, `fields` ke kram mein. Case 2 mein sirf number bahut bada hai.

## Samasya samjho

- Report ka kram `fields` deta hai, `request` nahi.
- `None` aur sirf spaces wala text matlab kuch diya hi nahi gaya.
- `0` aur `False` di hui values hain.

> **Note:** Project mein iske liye aksar schema library lete hain. Use bhi yahi sawaal poochne hote hain, isliye pata rakho ki wo `True` aur `2.0` ko kya kehti hai.

## Hal tak pahuncho

### Example 1: teen fields wali hotel request

`nights` `0` hai aur `min` 1, `breakfast` `"yes"` hai aur type `yesno`, `to` `"Goa"` hai. Zero diya gaya hai aur poora number hai, par 1 se kam: `out of range`. Text `"yes"` `True` nahi hai: `wrong type`. Goa theek hai.

**Kyun ye example?** Ye dikhata hai ki har sawaal ka matlab tabhi hai jab usse pehle wale ka jawab mil chuka ho.

### Brute force

Saari fields par chaar lists banao, har problem ki ek, aur phir har field ko unme dhoondho. 12 fields ke form par chalta hai, par sawaalon ka kram lists ke kram mein chhup jaata hai.

### Optimal

Ek helper likho jo value aur uski field leta hai aur pehli problem lautata hai. Kram se poocho: hai ya nahi, type sahi hai, limit ke andar hai, allowed hai. Main function sirf jawab jodta hai aur unknown keys sorted order mein lagata hai.

## Code likho

Input padho, `check_request` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(f + k log k) per case hai aur extra space O(f + k) hai.

Aam galti: Poore number ke liye `isinstance(value, int)` likhna. `True` nikal jaata hai, aur airline ko ek traveller milta hai jo kisi ne maanga hi nahi.

**Jo JSON padha ja sake, zaroori nahi ki wo sahi bhi ho.**
