## Samasya

**Aise rooms chalao jo museum ke hain, aur aise exhibits jo uske nahi hain.**

```text
Input              Output
12                 yes
piece vase 500     yes
piece coin 40      yes
open east 2        yes
open west 1        540
show vase east 3   yes
show coin east 5   500
value east         vase
move coin west     0
value east         coin
day 3
value east
day 9
```

Vase ka aakhri din 3 hai, isliye `day 3` use wapas deta hai. Move ne coin ka room badla, aakhri din nahi.

## Samasya samjho

- Rooms museum ke andar bante hain aur wahin khatam hote hain.
- Exhibits bahar se aate hain, bahar badalte hain, aur wahi objects ban kar laut-te hain.
- Aakhri din loan ki baat hai, exhibit ya room ki nahi.

> **Note:** Ek class dono tarah ke parts rakh sakti hai: rooms ke liye composition, exhibits ke liye aggregation.

## Hal tak pahuncho

### Example 1: gaon ke mele ka ek tent

Tent mein do jagah hain. 50 ka lamp din 2 tak aata hai aur 80 ki ghadi din 6 tak. Value 130 hai. Maalik ab kehta hai lamp 70 ka hai: value 150 ho jaati hai. Din 2 par lamp ghar jaata hai aur 80 bachta hai.

**Kyun ye example?** Keemat bahar badalti hai, aur ek loan doosre se pehle khatam hota hai.

### Brute force

Naam aur value room mein copy karo. Pehli nayi keemat se hi jod galat ho jaata hai, aur ant mein wapas dene ko object nahi hota.

### Optimal

`Room` loans rakhta hai: exhibit ka reference aur uska aakhri din saath mein. Value wo tabhi poochhta hai jab kisi ko jod chahiye. `Museum` rooms rakhta hai aur kuch badalne se pehle mana karne ki har wajah dekhta hai. Room band karte waqt pehle loans wapas hote hain.

```text
          1          0..*
  Museum <#>-------------- Room
  openRoom, show           places
  move, endDay               <>
  closeRoom, value           |
                             | 0..*  (with its last day)
                             v
                        «interface»
                          Exhibit
                          name, value
  <#> composition: the room ends with the museum
  <>  aggregation: the exhibit goes home
```

## Code likho

Ek `Museum` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(e) for a call hai aur extra space O(e) hai.

Aam galti: Exhibits ko room ka hissa maan lena. Tab room band karne se doosron ka saamaan gayab ho jaata hai.

**Har part ke liye poocho use kisne banaya: wahi tay karta hai wo kab khatam hoga.**
