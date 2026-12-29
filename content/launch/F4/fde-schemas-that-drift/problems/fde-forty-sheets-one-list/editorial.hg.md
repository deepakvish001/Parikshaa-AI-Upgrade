## Samasya

**Rules ki ek list par chalo jo ek karkhane ki row ko hamare record mein badalti hai.**

```text
Input
2
{"mapping": [{"to": "design_no", "from": "Item", "steps": ["trim", "upper"]}, {"to": "metal", "from": "Mtl.", "steps": ["trim", {"swap": {"YG": "yellow gold"}}]}, {"to": "net_mg", "from": "Gold wt", "steps": ["trim", "grams"]}, {"to": "making_paise", "from": "Making", "steps": ["trim", "rupees"]}], "row": {"Item": " rn-204 ", "Mtl.": "YG ", "Gold wt": "4.35", "Making": "1,250.5", "Tray": "7"}}
{"mapping": [{"to": "size", "from": "Size", "steps": ["trim"]}, {"to": "stone", "from": "Stone", "steps": [{"swap": {"-": ""}}, "upper"]}, {"to": "colour", "from": "Stone Col", "steps": ["trim"]}], "row": {"Size": "  ", "Stone": "-"}}

Output
{"missing": [], "record": {"design_no": "RN-204", "making_paise": 125050, "metal": "yellow gold", "net_mg": 4350}, "unused": ["Tray"]}
{"missing": ["Stone Col"], "record": {"colour": null, "size": null, "stone": null}, "unused": []}
```

Case 1 number saaf karta hai, metal badalta hai, aur weight aur paise ko whole numbers banata hai. Case 2 mein teen null teen wajah se hain, aur sirf ek missing column hai.

## Samasya samjho

- Steps ka kram file ka hai, tumhare code ka nahi.
- Khaali aur missing dono record mein `null` hain, par batana sirf missing column hai.
- `unused` bade kaam ka hai: naya column pehle hi din wahan dikh jaata hai.

> **Note:** Asli mapping files jaan boojh kar chhoti rakhi jaati hain. Jab file ko loops chahiye, tab us karkhane ko apna code chahiye.

## Hal tak pahuncho

### Example 1: jhumke ka karkhana jo silver ko `SL` likhta hai

`metal` ke rule ke steps hain trim, upper aur `SL` se `silver` ka swap. Cell ` sl ` pehle `sl` banta hai, phir `SL`, phir `silver`. Swap pehle hota to table ko ` sl ` milta aur kuch na milta.

**Kyun ye example?** Isse dikhta hai ki staff ko apne likhe kram par bharosa kyun hona chahiye.

### Brute force

Saare cells lao, phir har rule ka pehla step, phir doosra, aur aise hi aage. Jawab wahi hai, par har value ki kahani kai chakkaron mein bikhar jaati hai aur error mein samajhna mushkil hota hai.

### Optimal

Ek baar mein ek rule lo. Cell lao, column row mein na ho to note karo, aur value ko steps se guzaaro. Khaali hote hi ruko. Loop ke baad value ya `null` likho, aur row ke columns ko rules wale columns se milao.

## Code likho

Input padho, `apply_mapping` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rules · steps + columns) per case hai aur extra space O(rules + columns) hai.

Aam galti: Paise ko `float` se nikaalna. `4.35 * 100` 435 se zara sa kam hai, aur `int` use 434 par kaat deta hai.

**Fark ko data mein rakho, aur ek chhota function use theek theek maane.**
