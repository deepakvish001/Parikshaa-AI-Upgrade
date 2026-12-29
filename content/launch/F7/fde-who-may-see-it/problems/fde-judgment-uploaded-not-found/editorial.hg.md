## Samasya

**Shelf ko index se milao aur file-dar-file batao ki kya galat hai aur kitna urgent hai.**

```text
Input
1
{"now": 720, "grace": 60, "files": [{"id": "F-11", "rev": 1, "changed": 540, "readers": ["@juniors"]}, {"id": "F-12", "rev": 2, "changed": 300, "readers": ["@partners"]}, {"id": "F-13", "rev": 1, "changed": 100, "readers": ["@partners"]}, {"id": "F-14", "rev": 1, "changed": 700, "readers": ["@partners"]}], "parts": [{"file": "F-12", "rev": 1, "part": 1, "of": 1, "readers": ["@partners"]}, {"file": "F-13", "rev": 1, "part": 1, "of": 1, "readers": ["@partners"]}, {"file": "F-10", "rev": 4, "part": 1, "of": 3, "readers": ["@juniors"]}]}

Output
{"late": [["F-11", "missing"], ["F-12", "old"]], "since": 300, "urgent": [["F-10", "gone"]]}
```

`F-10` sirf index mein hai: gone. `F-11` ka 180 minute baad bhi koi part nahi: missing. `F-12` purane revision mein hai. Dono late files 540 aur 300 par badli thi, isliye `since` 300 hai.

## Samasya samjho

- Shelf sahi hai, index sirf uski copy hai.
- Ghadi aakhri teen words ke liye ginti hai, pehle do ke liye nahi.
- Ek file ko ek word milta hai, jo pehla sahi baithe.

> **Note:** `since` bhi desk ko bhejo. Ek late file matlab ek kharab scan; chaar din ka `since` matlab ruki hui job.

## Hal tak pahuncho

### Example 1: library jiski online list shelves se peeche chalti hai

`now` 100 hai, `grace` 10. Kitaab A 95 par badli aur list mein nahi: abhi time hai. Kitaab B 95 par badli aur sirf staff ke liye band hui, par list use sabko dikhati hai: urgent. Kitaab C 40 par badli, uske parts 1, 1 aur 3 hain, 3 mein se: torn, aur `since` 40 hai.

**Kyun ye example?** Do kitaabein ek hi minute par badli, aur unme se sirf ek ruk sakti hai.

### Brute force

Paanchon words mein se har ek ke liye shelf aur poora index dekho aur jin files par baithe unhe jodo, sabse kamzor word pehle, taaki mazboot wala use badal de. Is par yakeen karna aasaan hai, par har file poora index padhti hai.

### Optimal

Parts ko file se groups mein daalo. Jin groups ki file shelf par nahi, wo gone hain. Har file ke liye pehle zyada readers poocho; phir ghadi dekho; phir poocho ki koi part nahi, alag revision ya kam readers, aur koi number gayab. Pehle haan par ruko. Har part bas kuch hi baar padha jaata hai.

## Code likho

Input padho, `check_index` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(files + parts + names) per case hai aur extra space O(files + parts) hai.

Aam galti: Parts ginna. Teen mein se teen parts poora lagta hai, par job ne part 1 do baar likha aur part 2 kabhi nahi.

**Kam dikhna job ka intezaar kar sakta hai; zyada dikhna nahi.**
