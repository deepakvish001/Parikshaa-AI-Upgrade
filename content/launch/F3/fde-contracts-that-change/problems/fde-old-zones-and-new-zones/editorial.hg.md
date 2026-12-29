## Samasya

**Dono mein se kisi bhi version ke record ko apne ek roop mein badlo, aur anjaan version ko mana karo.**

```text
Input
2
{"wagon": "BX-101", "state": "M", "km_left": 42, "eta": "14:05", "seal": "OK"}
{"version": "2", "wagon": {"no": "BX-202", "type": "flat"}, "status": "HELD", "left_m": 118000, "eta_min": 1290, "seals": [{"no": "S1", "intact": true}, {"no": "S2", "intact": false}]}

Output
{"eta": 845, "km_left": 42, "sealed": true, "status": "MOVING", "wagon": "BX-101"}
{"eta": 1290, "km_left": 118, "sealed": false, "status": "HELD", "wagon": "BX-202"}
```

Sample 1 mein ek record ka version nahi hai aur wo purane niyam se padha jaata hai; doosra version 2 hai. Dono wahi paanch naam lekar nikalte hain.

## Samasya samjho

- Dono version naam mein, gehraai mein, unit mein aur "sealed" kehne ke tareeke mein alag hain.
- "Pata nahi" hamare roop mein `None` hai, zone chahe jaise bhi kahe.
- 0 km aur minute 0 pata wali values hain.

> **Note:** Jab aakhri zone bhi badal jaaye, tab ek function aur ek line hatao. Program mein aur kuch nahi badalta.

## Hal tak pahuncho

### Example 1: ek hi wagon, purane zone se bhi aur naye zone se bhi

Purana zone `"km_left": 13` aur `"eta": "01:30"` bhejta hai. Naya `"left_m": 12600` aur `"eta_min": 90` bhejta hai. Pehla adapter 13 rakhta hai aur 1 * 60 + 30 = 90 nikalta hai. Doosra 12600 ko upar 13 tak round karta hai aur 90 rakhta hai. Dono results barabar hain.

**Kyun ye example?** Screen dono mein farak na kar sake, yahi poora maqsad hai.

### Brute force

Har purane record ko naye roop mein likho, aur uske baad sirf version 2 padho. Ye tab tak achha chalta hai jab tak naya roop purane ki har baat keh sakta ho.

### Optimal

Point se pehle wala number lo, us version ka function chuno, aur use hamara roop banane do. Har function apni missing values khud sambhalta hai, aur `if version` kahin aur nahi aata.

## Code likho

Input padho, `to_ours` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(s) for s seals hai aur extra space O(1) hai.

Aam galti: Fields dekhkar version ka andaaza lagana, jaise `if "left_m" in record`. Tab jis naye record mein distance pata nahi wo purana lagta hai.

**Version ek hi baar poocha jaata hai, darwaze par.**
