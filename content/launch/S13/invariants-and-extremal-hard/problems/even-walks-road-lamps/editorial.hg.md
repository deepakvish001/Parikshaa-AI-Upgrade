## Samasya

**Even length ke closed rounds chalo, jo lamps flip karte hain, aur sabse chhoti bachne wali lamp string dhoondho.**

```text
Input   Output
5 5     00001
1 2
2 3
3 4
1 4
4 5
11111
```

Clubs 4 aur 5 par jale lamps ki ginti odd hai, 3 aur 1. Road 5 unhe jodti hai, to akela uska lamp dono baatein bachata hai, aur `00001` best hai.

## Samasya samjho

- Round walk har club me jitni baar aata hai utni baar nikalta hai. To club ke jale lamps ki parity wahi rehti hai.
- Even walk even lamps flip karta hai. To poore jude hisse ki parity bhi wahi rehti hai.
- Aur kuch nahi bachta: ek hisse ke do odd rounds ko do baar chale gaye raaste se joda ja sakta hai.

> **Note:** Jo hisse jude nahi hain unke totals alag hain.

## Hal tak pahuncho

### Example 1: ek road se jude do triangles

Pehle triangle ka chakkar lagao, road paar karo, doosre ka chakkar lagao, aur wapas aao. Ye 3 + 1 + 3 + 1 = 8 steps hain. Road do baar flip hoti hai, to sirf dono triangles badalte hain.

**Kyun ye example?** Akela triangle flip nahi ho sakta, par do saath me ho sakte hain, chahe wo door hon.

### Brute force

Har walk ka lamp set jama karo aur unhe milao. 60000 roads me in sets ki ginti bahut badi hai.

### Optimal

Lamp ko off kiya ja sakta hai jab baad ke lamps parity theek kar sakein. To aakhri road se pehli tak chalo aur road tabhi rakho jab wo do groups jode. Ye forest saare clubs theek karta hai. Har hisse ko apne total ke liye ek road aur chahiye: odd round banane wali aakhri road. Baaki sab off karo. Forest ko leaves se upar solve karo; jis hisse ka total galat ho, uski extra road jalao aur phir solve karo.

## Code likho

Input padho, `smallestLamps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:even-walks-road-lamps-run]]

Time complexity O((n + m) · log n) hai aur extra space O(n + m) hai.

Aam galti: poore sheher ka total ek hi baar check karna.

**Pehle dhoondho kya bachta hai, phir use sabse baad ki roads par rakho.**
