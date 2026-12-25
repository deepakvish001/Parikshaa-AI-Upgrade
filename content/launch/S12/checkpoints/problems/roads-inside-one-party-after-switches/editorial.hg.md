## Samasya

**Gaon party badalte rahein to friendly sadkon ki ginti rakho.**

```text
Input     Output
4 5 3     3
1 2 1 2   5
1 2       2
2 3
3 4
4 1
1 3
2 1
4 1
1 3
```

Shuru me sirf road 1-3 ek party ke do gaon jodti hai. Pehle do badlav do-do friendly sadkein jodte hain, aur aakhri teen hataata hai, to jawab 3, 5 aur 2 hain.

## Samasya samjho

- `v` badle to sirf `v` ki sadkein badal sakti hain.
- Fayda hai party `p` wale padosiyon ki ginti minus purani party wale.
- Wahi party dobara mile to koi fayda nahi.

> **Note:** Ek gaon ki hazaaron sadkein ho sakti hain aur wo har step me badal sakta hai.

## Hal tak pahuncho

### Example 1: ek centre aur chaar leaves

Party 1 ka centre aur parties 1, 2, 2, 3 ki leaves lo. Ek sadak friendly hai. Centre party 2 me jaata hai: table batati hai do padosi party 2 ke aur ek party 1 ka, to fayda 1 aur ginti 2.

**Kyun ye example?** Isse dikhta hai ki table sadkon ko chhue bina turant jawab deti hai.

### Brute force

Badle gaon ki sadkein scan karo, ya saari. 30000 sadkon wala centre 30000 baar badle to 90 crore steps.

### Optimal

√m se zyada sadkon wale gaon ko bada kaho. Bada gaon har party ke padosiyon ki ginti rakhta hai. Chhota gaon zyada se zyada √m steps me scan hota hai. Bade gaon zyada se zyada 2√m hain, to har badlav ke baad bade padosiyon ki tables jaldi update hoti hain.

## Code likho

Input padho, `friendlyRoads` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:roads-inside-one-party-after-s-run]]

Time complexity O((m + q) · √m) hai aur extra space O(m + 50·√m) hai.

Aam galti: ye bhoolna ki bade gaon ko bhi apne bade padosiyon ko batana hai ki wo badla.

**Zyada sadkein hon to table, kam hon to scan.**
