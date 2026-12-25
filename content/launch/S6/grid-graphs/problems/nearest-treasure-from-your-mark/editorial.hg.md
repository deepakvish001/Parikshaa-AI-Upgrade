## Samasya

**Sabse kam steps wala khazana dhoondo, tie me pehle row phir column.**

```text
Input   Output
2 4     2 4 2
T#@.
...T
```

`@` se right aur phir neeche jaakar row 2, column 4 wala khazana milta hai. Row 1, column 1 wale ke liye chattaan ke ghoom kar jaana padta hai.

## Samasya samjho

- Chattaan raasta rokti hai, khazane nahi.
- Steps chalne ke raaste par gine jaate hain, seedhi line me nahi.
- Tie me chhoti row, phir chhota column.

> **Note:** Har step ka kharcha barabar hai, isliye saadi queue kaafi hai.

## Hal tak pahuncho

### Example 1: barabar doori wale do khazane

Rows `.T.`, `@..` aur `.T.` lo. Row 1 wale khazane ke liye 2 steps lagte hain aur row 3 wale ke liye bhi. Tie chhoti row ko jaata hai, to jawab row 1, column 2, 2 steps hai.

**Kyun ye example?** Search neeche wale khazane se pehle mil sakti hai, isliye queue ka kram jawab tay nahi karna chahiye.

### Brute force

Har square ko padosiyon se sudhaarte raho jab tak koi value na badle. Ghumavdaar raaste ko utne hi rounds chahiye jitna wo lamba hai, jo 100000 squares ke liye bahut slow hai.

### Optimal

`@` se BFS chalao. Queue squares ko doori ke kram me dekhti hai, isliye har square ko pehli baar me hi sabse kam steps milte hain. Search khatam hone par squares ko row by row dekho. Khazane ko best tabhi banao jab uski doori best se strictly kam ho. Pehle ki rows aur columns pehle aate hain, to tie apne aap sulajh jaata hai.

## Code likho

Input padho, `nearestTreasure` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nearest-treasure-from-your-mar-run]]

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: search me pehla khazana milte hi ruk jaana, jisse tie rule chhoot jaata hai.

**Search ko doori nikaalne do aur winner alag scan se chuno.**
