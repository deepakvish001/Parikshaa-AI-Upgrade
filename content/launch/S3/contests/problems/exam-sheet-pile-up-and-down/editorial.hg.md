## Samasya

**Batao neeche-upar chalte hue sheets order me lene me kitne passes aur looks lagte hain.**

```text
Input     Output
4         3 11
3 1 4 2
```

Pile 3 1 4 2 me do sheets pehle pass me, ek doosre me aur ek teesre me milti hai, jo jagah 3 par rukta hai.

## Samasya samjho

- `pile[i]` upar se jagah `i` ka roll number hai.
- Passes neeche, upar, neeche, aise chalte hain.
- Poora pass `n` looks ka hai; aakhri wala pehle rukta hai.

> **Note:** Nikaali hui sheet ki jagah bhi dekhne wali jagah ginti hai, to jagahein khisakti nahi.

## Hal tak pahuncho

### Example 1: ek chhota pile

Pile 2 3 1 lo. 1, 2, 3 ki jagah 3, 1, 2 hai. Pass 1 neeche jaakar jagah 3 par sheet 1 leta hai. Sheet 2 upar hai, to pass 2 upar jaata hai; pehle jagah 2 aati hai jahan 3 hai, abhi nahi chahiye, phir jagah 1 par 2 milta hai. Sheet 3 jagah 1 se neeche hai, to pass 3 neeche jaakar jagah 2 par rukta hai. Looks: 3 + 3 + 2 = 8.

**Kyun ye example?** Jo sheet apni baari se pehle dikhti hai use agle pass ka wait karna padta hai.

### Brute force

Pile par jagah-jagah, pass ke baad pass chalo. n passes me n jagah ho sakti hain, yaani 10 billion looks.

### Optimal

`place[roll]` store karo. Rolls ko 1 se n tak lo. Neeche jaate waqt agla usi pass me tabhi hai jab uski jagah badi ho; upar jaate waqt tabhi jab chhoti ho. Warna ulti direction me naya pass shuru. Looks = `(passes - 1) · n` plus sheet n ki doori us sire se jahan se aakhri pass shuru hua.

## Code likho

Input padho, `sheetPasses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exam-sheet-pile-up-and-down-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har pass top se shuru karna, ya upar wale aakhri pass ko top se naapna.

**Poochho har number kahan hai, ye nahi ki har jagah kya hai.**
