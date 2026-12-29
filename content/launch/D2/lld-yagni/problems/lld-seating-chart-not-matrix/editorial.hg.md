## Samasya

**Bahut bade halls mein yaad rakho ki kaun kahan baitha hai, jahan har insaan ki zyada se zyada ek seat hai.**

```text
Input             Output
5                 ok
hall a 3 4        ok
seat a ravi 1 2   -
seat a ravi 2 3   2-3
row a 1
where a ravi
```

Doosra `seat` Ravi ko hataata hai. Row 1 ki uski purani seat khaali ho jaati hai, isliye wo row khaali hai aur wo `2-3` par milta hai.

## Samasya samjho

- Chaar calls hi poora contract hain. Unmein se kisi ko grid nahi chahiye.
- Do calls naam se shuru hoti hain, do row se, isliye dono taraf ka raasta rakha jaata hai.
- Mana hone par kuch nahi badalta, zara sa bhi nahi.

> **Note:** Matrix kharab nahi likhi thi. Wo har kaam ke liye bani thi, aur ye chart sirf ek kaam hai.

## Hal tak pahuncho

### Example 1: 3 places wali 2 rows ka hall

Zoya `1-3` par hai aur Meera `1-1` par. Row 1 `meera zoya` deti hai. Zoya `1-1` maangti hai aur `taken` sunti hai, isliye abhi bhi `1-3` par hai. Meera chali jaati hai, Zoya phir maangti hai aur `ok` sunti hai. Ab row 1 sirf `zoya` deti hai.

**Kyun ye example?** Isme place ke hisaab se kram, bina asar wala inkaar, aur khaali hoti seat, teeno dikhte hain.

### Brute force

Matrix rakho aur naam ke liye saare cells dekho. Chhote kamre mein pata nahi chalta. Das lakh rows aur das lakh places wale hall mein 2000 logon ke liye das lakh guna das lakh cells lagenge.

### Optimal

Logon ko rakho, seats ko nahi. Ek map naam se seat tak jaata hai, doosra row aur place se naam tak. `seat` pehle check karta hai, phir `leave` call karta hai, phir dono maps likhta hai. Sirf `seat` aur `leave` likhte hain, isliye dono maps alag nahi ho sakte. `row` places ke kram mein nayi list banata hai.

```text
  before:  SeatingChart --> Matrix (a cell for every seat)
                            get, set, fill, transposed, swapRows

  after:   SeatingChart
           spots: name -> (row, place)
           taken: row -> place -> name
           seat, placeOf, leave, row
```

## Code likho

Ek `SeatingChart` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a person, O(k log k) for a row with k people hai aur extra space O(people) hai.

Aam galti: Purani seat pehle khaali karna aur check baad mein karna. Jo taken seat maangta hai uske paas phir koi seat nahi bachti.

**Class ko un calls se design karo jo use milti hain, us cheez ki shakal se nahi jise wo dikhati hai.**
