## Samasya

**Har paragraph ko uske upar ki headings ki chain do.**

```text
Input
1
{"name": "Service TR series", "lines": [[1, "TR-20"], [0, "Two men lift it."], [2, "Cooling water"], [0, "Fill to the red line."], [2, "Gear oil"], [0, "Fill to the red line."]]}

Output
[{"path": ["Service TR series", "TR-20"], "text": "Two men lift it."}, {"path": ["Service TR series", "TR-20", "Cooling water"], "text": "Fill to the red line."}, {"path": ["Service TR series", "TR-20", "Gear oil"], "text": "Fill to the red line."}]
```

"Fill to the red line." do baar aata hai, ek baar "Cooling water" ke neeche aur ek baar "Gear oil" ke neeche, aur sirf path se farak pata chalta hai.

## Samasya samjho

- Path manual ke naam se shuru hota hai, isliye pehli heading se pehle ke paragraph ka bhi path hai.
- Chhoote hue levels path mein khaali jagah nahi chhodte.

> **Note:** Aam taur par index karne se pehle path ko text ke aage lagate hain. Tab "TR-40 oil" ki search aisa vaakya bhi dhoondh leti hai jisme dono shabd nahi hain.

## Hal tak pahuncho

### Example 1: levels 1, 3, 3, 2

"Seal" (1) aur "Removing" (3) ke baad dono khuli hain. "Fitting" (3) "Removing" ko band karti hai. "Test run" (2) "Fitting" ko band karti hai, kyunki 3 kam se kam 2 hai, aur "Seal" par rukti hai, kyunki 1, 2 se kam hai.

**Kyun ye example?** Yahan list ki jagah aur level alag number hain, aur chhota solution isi se tootta hai.

### Brute force

Har paragraph se upar chalo aur har wo heading lo jo ab tak li gayi headings se badi hai. Ye sahi hai, par lamba manual har paragraph ke liye phir se padha jaata hai.

### Optimal

Khuli headings ki list rakho, level aur text ke pairs mein. Heading aaye to ant se pairs nikaalo jab tak unka level nayi ke level se kam nahi hai, phir nayi jodo. Paragraph aaye to texts copy karo. Har heading ek baar andar jaati hai aur ek baar bahar.

## Code likho

Input padho, `with_path` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d) for n lines and depth d hai aur extra space O(d) hai.

Aam galti: List ko `level - 1` entries tak kaatna. Har saaf manual mein ye chalta hai, aur pehle hi writer par toot jaata hai jo ek level chhod de.

**Jo badi nahi hai use band karo, phir nayi kholo.**
