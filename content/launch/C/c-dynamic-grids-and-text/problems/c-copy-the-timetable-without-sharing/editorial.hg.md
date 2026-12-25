## Samasya

**Strings ki array ko aise kaise copy karein ki copy aur original ek doosre par kabhi asar na daalein?**

```text
Input       Output
2 3         old
drama       drama
quiz        yuiz
set 1 1 x   new
old 2 1 y   quiz
swap 1 2    xrama
```

Copy `drama` ko `xrama` banati hai aur apni do rows swap karti hai, to `quiz`, `xrama` milta hai. `old` wala badlav sirf pehle timetable mein `quiz` ko `yuiz` banata hai.

## Samasya samjho

- Ek timetable `n + 1` blocks hai: ek pointers ka aur har word ka ek.
- `swap` pointers khiskata hai, `set` letters likhta hai; dono copy mein hote hain.
- Program dono timetable free karta hai, isliye koi block dono ka nahi ho sakta.

> **Note:** `copy = rows` sirf ek address copy karta hai, aur kuch nahi.

## Hal tak pahuncho

### Example 1: theek dikhne wali shallow copy

Rows `kite` aur `drum` lo. Sirf do pointers nayi array mein copy karo. Nayi array mein swap sahi dikhta hai, kyunki dono arrays alag hain. Ab copy ke `kite` ka pehla letter `b` karo: original bhi `bite` kehta hai, kyunki dono pointers unhi letters par jaate hain.

**Kyun ye example?** sirf swap se galti nahi pakdi jaati, letter likhne se pakdi jaati hai.

### Brute force

Har row ke liye block lo aur letters ko zero byte samet loop mein copy karo. Sahi hai aur `strcpy` jitna hi kaam karta hai.

### Optimal

`n` pointers ka block lo. Har row ke liye `strlen(rows[i]) + 1` bytes lo, ek extra zero byte ke liye, aur word wahan copy karo. Free karte waqt pehle har row chhodo aur pointer array sabse ant mein, kyunki array free hone ke baad rows tak pahunch nahi sakte.

## Code likho

Input padho, `copyTimetable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total letters + q) hai aur extra space O(total letters) hai.

Aam galti: `sizeof(rows[i])` bytes lena, jo pointer ka size hai, word ki length nahi.

**Deep copy original ke har block ke liye ek naya block banati hai.**
