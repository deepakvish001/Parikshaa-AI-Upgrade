## Samasya

**Dhundhle naksha ke saare roopon me wo gino jinme upar baayen se neeche baayen square tak walk hai, aur sabse chhoti lengths jodo.**

```text
Input   Output
3 4     18 40
.??#
??#.
.?..
```

Agar jhopdi ke neeche wala square khula hai, to walk 2 steps ki hai, 16 nakshon me. Agar band hai, to walk column 2 se ghoomkar 4 steps leti hai, 2 nakshon me. To 18 naksha aur 32 + 8 = 40.

## Samasya samjho

- Jhopdi aur shed dono pehle column me hain.
- Dhundhla square ek naksha me khula hai aur doosre me band; dono gine jaate hain.
- Sum me har good naksha ek baar aata hai, apni sabse chhoti length ke saath.

> **Note:** Naksha 2^100 tak ho sakte hain, par DP kabhi ek akele naksha ko nahi dekhta.

## Hal tak pahuncho

### Example 1: ek deewar jisme ek hi khula square hai

3 rows aur 3 columns lo, rows 1 aur 3 khuli, aur row 2 sirf ant me khuli. Aakhri column rows 1 aur 3 ke beech distance 2 deta hai. Ek column baayen beech ka square band hai, to walk ek step bahar, 2 steps aur ek step wapas leti hai: 4. Pehle column me ye 6 hai.

**Kyun ye example?** Number 6 daayen hisse se aata hai, us column ke apne squares se nahi.

### Brute force

q dhundhle squares ho to 2^q naksha hain, har ek ki apni search. Ye karib 20 dhundhle squares tak chalta hai, aur yahan 100 ho sakte hain.

### Optimal

Columns daayen se baayen padho. Baaki naksha padhe hue hisse ko sirf aise use kar sakta hai ki ek border square se andar jaaye aur doosre se bahar aaye. Isliye padhe hue hisse ke andar border squares ke beech ki walking distances ki table hi kaafi hai. Naye column me khule squares chunne par purani distance 2 se badhti hai, khule padosiyon ki distance 1 hai, aur phir har jodi ko beech ke squares se chhota karte hain. Bahut se naksha ek hi table dete hain: limits par bhi karib 2200 tables hain. Har table ke naksha gino aur tables ke beech ka har step yaad rakho. Ant me upar wali row se neeche wali row ki entry hi length hai.

## Code likho

Input padho, `smudgedMaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smudged-map-of-tea-terraces-run]]

Time complexity O(n · S · 2^m + S · 2^m · m^3), S is the number of different tables (about 2200 at the limits) hai aur extra space O(S · 2^m) hai.

Aam galti: sirf jhopdi se distances rakhna, ya sirf ye ki kaun juda hai. Walk wapas aane ke baad phir daayen ja sakti hai.

**State wahi hai jo bahar wala pooch sakta hai: yahan, kisi bhi do darwazon ke beech ki distance.**
