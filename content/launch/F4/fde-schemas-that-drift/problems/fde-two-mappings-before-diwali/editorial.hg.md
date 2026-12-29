## Samasya

**Har field ke liye batao ki do mappings ke results ek hi rows par kaise alag hain.**

```text
Input
1
{"old": {"metal": {"from": "Metal", "steps": ["trim"]}, "size": {"from": "Size", "steps": ["trim"]}, "stones": {"from": "Stones", "steps": ["trim", "whole"]}, "tray": {"from": "Tray", "steps": []}}, "new": {"metal": {"from": "Metal", "steps": ["trim", "upper"]}, "size": {"from": "Size", "steps": ["trim", "whole"]}, "stones": {"from": "Stones", "steps": ["trim", {"swap": {"-": ""}}, "whole"]}, "finish": {"from": "Finish", "steps": []}}, "rows": [{"Metal": "GOLD", "Size": "free", "Stones": "-"}, {"Metal": "gold", "Size": "12", "Stones": "3"}, {"Metal": "gold", "Size": "14", "Stones": "0"}]}

Output
{"added": ["finish"], "changed": [{"after": null, "before": "free", "field": "size", "gained": 0, "lost": 1, "other": 2, "row": 1}, {"after": "GOLD", "before": "gold", "field": "metal", "gained": 0, "lost": 0, "other": 2, "row": 2}], "gone": ["tray"], "harmless": ["stones"]}
```

`size` pehle aata hai kyunki ek value kho gayi: `free` number nahi ban sakta. `metal` do rows mein alag hai, par wahan kuch khoya nahi. `stones` badla gaya aur pehle jaisa hi deta hai.

## Samasya samjho

- Rules ko padh kar nahi milate; unke results milate hain.
- `null` aur `""` har page par ek jaise dikhte hain, isliye unke beech ka badlaav khabar nahi hai.
- Kho gayi value badli hui value se buri hai, isliye list aur example mein wahi aage hai.

> **Note:** `harmless` ka matlab hai in rows par harmless. Kisi busy din ki rows lo, test ke liye likhi das lines nahi.

## Hal tak pahuncho

### Example 1: mangalsutra ka karkhana jiska `clasp` wala rule badla gaya

Kal ki teen rows hain. Purana `hook`, `null`, `S` deta hai; naya `HOOK`, `ring`, `null`. Pehli row other hai, doosri gained, teesri lost. Ginti 1, 1 aur 1 hai, aur example row 3 hai.

**Kyun ye example?** Pehli alag row 1 hai, par staff ko row 3 dikhni chahiye.

### Brute force

Har field ke liye dono versions saari rows par phir se chalao aur har row ke saamne letter likho. Baat saaf hai, par 15 fields hon to wahi rows 15 baar nikaali jaati hain.

### Optimal

Har version ek baar chalao aur results ki dono lists rakho. Har saajhe field ke liye dono lists par saath chalo. Barabar values aur bina value wale jode chhodo, baaki ko naam do, gino, aur pehli lost aur pehli alag row yaad rakho. Jis field mein koi row alag nahi, wo harmless hai agar uska rule badla gaya tha.

## Code likho

Input padho, `compare_mappings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(fields · rows) per case hai aur extra space O(fields · rows) hai.

Aam galti: Khaali dhoondhne ke liye `not value` poochhna. Tab jo making charge 0 se kuch nahi ban gaya, wo dikhta hi nahi.

**Badle hue rule par behas mat karo; dono chalao aur rows dikhao.**
