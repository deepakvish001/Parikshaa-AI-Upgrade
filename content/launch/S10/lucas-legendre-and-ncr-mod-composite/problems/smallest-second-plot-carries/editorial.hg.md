## Samasya

**Sabse chhota `b ≥ B` nikaalo jisse `p^e`, `C(a + b, a)` ko divide kare.**

```text
Input      Output
2          3
5 0 2 2    14
4 10 3 2
```

Base 2 me `5 = 101`. `b = 3 = 011` ke saath jod me teen places par carry hota hai, to 4, `C(8, 5)` ko divide karta hai.

## Samasya samjho

- `C(a + b, a)` me `p` ka exponent base `p` me `a + b` ke carries ke barabar hai.
- Carries kisi bhi place par ho sakte hain, sirf neeche wale nahi.
- `B` neeche ki limit hai, to `b` ko usse compare karna padta hai.

> **Note:** Jawab `B + p^(v+e)` se bada nahi, jahan `v` matlab `p`, `a` ko kitni baar divide karta hai; ye karib `10^18` se kam hai.

## Hal tak pahuncho

### Example 1: base 3 me carry upar jaata hai

`a = 3 = (1,0)`, `B = 0`, `p = 3`, `e = 1` lo. `a` ka sabse neeche ka digit 0 hai, to wahan carry shuru nahi ho sakta. Agle place par digit 1 ko `b` me digit 2 chahiye, yaani `b = 6`. Sach me `C(9, 3) = 84`, 3 se divide hota hai.

**Kyun ye example?** Neeche ka zero carry ko upar dhakelta hai.

### Brute force

`b = B, B + 1, …` test karo aur carries gino. Jawab `10^9` ya usse bahut bada ho sakta hai, to ye slow hai.

### Optimal

`b` ke digits sabse neeche se chuno. Kuch places ke baad aage sirf teen cheezein matter karti hain: carry, carries ki ginti (`e` tak), aur bana hissa `B` ke us hisse se chhota, barabar ya bada. Har state ke liye sabse chhota hissa rakho. Ek hi nayi state dene wale digits me sirf sabse chhota chahiye: 0, carry dene wala sabse chhota digit, aur `B` ka digit. `B` se bada aisa digit jo carry na de kabhi nahi chahiye: use `B` ka digit karke neeche ke saare digits `p − 1` kar do, to chhota aur sahi `b` milta hai. Aakhir me `e` carries wali wo best state lo jo `B` se neeche na ho.

## Code likho

Input padho, `minSecond` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-second-plot-carries-run]]

Time complexity O(e · log(answer)) hai aur extra space O(e) hai.

Aam galti: `b` ko `−a` modulo `p^e` lena. Isse carries sirf neeche aate hain, jabki bahut chhota `b` ho sakta hai.

**Neeche ki limit aur carry count ek chhote digit DP me saath aa jaate hain.**
