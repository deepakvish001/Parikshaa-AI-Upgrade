## Samasya

**Buttons laal aur neele darwaze palatte hain, to exit tak sabse kam steps batao.**

```text
Input   Output
1 5     5
*S.BE
```

Neela darwaza tumhare aur exit ke beech hai, isliye pehle left me button tak jao. Phir 4 aur steps me khule neele darwaze se nikal jao.

## Samasya samjho

- Darwaze saare ek saath badalte hain, ek-ek karke nahi.
- Button har baar kaam karta hai jab us par kadam rakhte ho.
- Ek square par kai baar chal sakte ho.

> **Note:** Darwazon ki position bhi tumhari jagah ka hissa hai.

## Hal tak pahuncho

### Example 1: raaste me hi button

Row `S.*B.E` lo. Right chalte hue step 2 par button aata hai, jo neela darwaza khol deta hai. Step 3 darwaza, step 4 floor aur step 5 exit.

**Kyun ye example?** Yahan button raaste me hi hai, to bina ghoome kaam aa jaata hai.

### Brute force

Saari halaat par baar baar ghoomkar padosiyon ko sudhaaro jab tak kuch na badle. Lambe ghumavdaar raaste ko har step ke liye ek sweep chahiye.

### Optimal

Halat hai square aur ek bit jo batata hai ki darwaze odd baar palte hain ya nahi. In halaat ko queue se search karo. Button me ghuste hi bit palat do. Laal darwaza tab khula hai jab bit 0 ho aur neela jab bit 1 ho. Search jab pehli baar exit nikaalti hai, wahi sabse chhota raasta hai.

## Code likho

Input padho, `fewestSteps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:museum-buttons-swap-red-blue-d-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: sirf squares ko visited maanna, jisse button ke baad wapas aana band ho jaata hai.

**Jab duniya badal sakti hai, to badlaav ko state me rakho.**
