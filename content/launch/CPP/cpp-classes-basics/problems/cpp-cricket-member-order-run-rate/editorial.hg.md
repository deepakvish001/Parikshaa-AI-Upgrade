## Samasya

**`Spell` kaise likhein ki uski teen values balls, runs, economy ke order mein bharein aur announce hon?**

```text
Input    Output
2        balls 24
25 4 0   runs 25
7 0 5    economy 625
         balls 5
         runs 7
         economy 840
         1 625
```

Pehle spell mein 24 balls aur 25 runs, yaani 625. Doosre mein 5 balls aur 7 runs, yaani 840. Chhoti wali spell 1 hai.

## Samasya samjho

- Announcements objects bante waqt aati hain, aakhri line se pehle.
- Bina ball wala spell kabhi best nahi hota.

> **Note:** order initialiser list nahi, declarations tay karti hain.

## Hal tak pahuncho

### Example 1: chhota spell

9 runs, 1 over aur 2 extra balls wala spell: pehle `balls_` mein 8, phir `runs_` mein 9, phir `economy_` mein `9 * 600 / 8 = 675`. Teesra step pehle do ko padhta hai, jinme value aa chuki hai.

**Kyun ye example?** `economy_` pehle declare hota to wo un values se pehle bharta jinhe wo padhta hai.

### Brute force

Constructor body mein values local variables mein nikalo, wahin announce karo aur members mein copy karo. Chalta hai, par har value do baar sambhalni padti hai.

### Optimal

`balls_`, `runs_`, `economy_` isi order mein declare karo aur har `note` call usi member ke initialiser mein likho. C++ unhe declaration order mein chalata hai, to announcements sahi aati hain aur `economy_` baaki do ko safely use karta hai. List bhi usi order mein likho, taaki padhne wala dhokha na khaye.

## Code likho

Ek `Spell` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: members ko constructor ke parameters ke order mein declare karna, jisse runs pehle announce hota hai.

**Members ko usi order mein declare karo jisme wo ek doosre par depend karte hain.**
