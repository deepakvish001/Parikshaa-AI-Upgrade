## Samasya

**Curve ko chhalaangon se fit karo, jahan damping number tay karta hai ki har chhalaang kitni badi ho.**

```text
Input   Output
2       1.625000000 0.875000000 0.625000000 0.336209311 0.333333333
2 1 1   1.200000000 0.000000000 2.200000000 2.720000000 0.333333333
1 0 0
0 1
2 4
2 1 1
0 0 1
2 2
3 5
```

Case 1 mein vaade wala drop 9.17 hai aur asli drop 9.66, isliye chhalaang rakhi jaati hai. Case 2 mein `a` 0 se shuru hota hai, isliye curve ko `b` mehsoos nahi hota, aur `b` nahi hilta.

## Samasya samjho

- Vaade wala drop curve ki seedhi tasveer se aata hai, asli drop khud curve se.
- Bura try sirf `damp` badalta hai. Point aur uska miss wahin rehte hain.
- Aakhri `damp` jawab ka hissa hai, isliye har achha aur bura try apna nishaan chhodta hai.

> **Note:** Bade `damp` par chhalaang chhoti hoti hai aur seedhe dhalaan par jaati hai. Chhote par wo poori least-squares chhalaang hai. Ek number dono ke beech le jaata hai.

## Hal tak pahuncho

### Example 1: ek unknown mein chhalaang

Maan lo ek hi unknown hai, $J^\top J = 4$ aur $J^\top r = 8$, aur `damp` 4 hai. Chhalaang -8 / 8 = -1 hai. Vaade wala drop 16 - 4 = 12 hai. Agar asli drop 0.5 ho, to wo 1.2 se kam hai, isliye wahin raho aur `damp` 16 ho jaata hai. Agli chhalaang -8 / 20 = -0.4 hai.

**Kyun ye example?** Isme drop asli hai, par bharose ke liye bahut chhota hai.

### Brute force

Readings par loops wahi kaam karte hain. 40000 readings aur 40 tries mein ye 1.6 million rows hain, har ek mein ek `exp` aur baarah products.

### Optimal

`p`, `r` aur miss ko saath mein state ki tarah rakho. Teen columns se `J` banao, 3 by 3 system solve karo, aur `r + J s` se vaade wala drop nikalo. State ko chhue bina nayi jagah dekho. Naya miss finite ho aur drop kaafi bada ho, to state badlo aur `damp` ghatao; nahi to sirf use badhao. Zero ya barabar columns nuksaan nahi karte, kyunki `damp` har direction mein kuch positive jodta hai.

## Code likho

Input padho, `careful_fit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(tries * n) hai aur extra space O(n) hai.

Aam galti: "Kya ye kharab hai?" poochhna, "kya ye achha hai?" nahi. Naya miss `nan` ho to har comparison false hota hai, aur toota hua point maan liya jaata hai.

**Chhalaang par utna hi bharosa karo jitna uska vaada sach nikla.**
