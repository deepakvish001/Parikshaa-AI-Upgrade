## Samasya

**Batao ki har board ki kisi row, column ya box me digit repeat hota hai ya nahi.**

```text
Input       Output
1           YES
5...3....
...7.....
..8......
.........
....5....
.........
.........
........1
.........
```

Chhah cells bhare hain aur jo row, column ya box share karte hain unme barabar digit nahi, to answer `YES`.

## Samasya samjho

- `.` khaali cell hai, use skip karo.
- Box nau 3 by 3 blocks me se ek hai, koi bhi 3 by 3 window nahi.
- Board ka solve hona zaroori nahi.

> **Note:** Har bhara cell ek row, ek column aur ek box me hai, to har digit ke liye teen cheezein yaad rakho.

## Hal tak pahuncho

### Example 1: do barabar digits jo sirf box share karte hain

Row 0, column 0 par 1 rakho aur row 1, column 1 par bhi. Rows aur columns alag hain. Dono ka box 0 hai, to doosra wahan 1 paata hai, board clean nahi.

**Kyun ye example?** Sirf rows aur columns check karne wala solution yahan galat yes bolega.

### Brute force

27 groups ki list banao aur uska size set ke size se milao. Sahi hai, par har cell teen baar padhta hai aur teen tarah ka code chahiye.

### Optimal

81 cells par ek baar chalo. Digit ke liye box = r / 3 * 3 + c / 3 nikaalo. Row, column ya box me pehle se ho to no. Warna teeno me likh do.

## Code likho

Input padho, `isClean` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-school-board-repeated-run]]

Time complexity O(81) per board hai aur extra space O(81) hai.

Aam galti: galat box number jaise r / 3 + c / 3, jo alag boxes ko mila deta hai.

**Ek pass, teen yaaddaasht: row, column, box.**
