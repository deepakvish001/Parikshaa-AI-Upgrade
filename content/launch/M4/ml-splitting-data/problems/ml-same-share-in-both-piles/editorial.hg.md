## Samasya

**Test pile aise bharo ki har class ka hissa poori list jaisa rahe, aur class ke andar sabse chhoti keys se chuno.**

```text
Input           Output
1               2 1 0
7 3             1 5 6
0 0 1 0 2 0 1
5 1 8 9 0 2 3
```

Ginti 2, 1 aur 0 banti hai. Row 4 ki key sabse chhoti hai, par uski class ko jagah nahi mili, isliye wo bahar rehti hai.

## Samasya samjho

- Ginti ka jod `take` hona chahiye, isliye har class ko alag round karna kaafi nahi.
- Bahut chhoti class ko 0 jagah mil sakti hai.
- Barabar fraction par chhota class number, barabar keys par chhoti row.

> **Note:** Test records kam ho to seedha draw kam milne wali class ko chhod sakta hai. Tab score uske baare mein kuch nahi batata.

## Hal tak pahuncho

### Example 1: das records, do classes

Class 1 ke 7 records hain, class 2 ke 3, aur `take` 3 hai. Hisse 2.1 aur 0.9 hain. Poore hisse 2 aur 0 hain, aur ek jagah bachi hai. Fraction 0.9 bada hai 0.1 se, isliye class 2 ko milti hai. Ginti 2 aur 1 hai.

**Kyun ye example?** Yahan bachi jagah chhoti class ko jaati hai, isliye use sabse badi class ko dena galat hota.

### Brute force

Har class ke liye poori list par dobara chalo. 50,000 records jo sab apni alag class hain, un par ye 2.5 billion steps hain.

### Optimal

Poore numbers mein kaam karo: `take * n_c` ko `n` se bhaag dene par quotient poora hissa deta hai aur remainder fraction ka kram, isliye barabari sach mein barabari hoti hai. Ghatte remainder ka stable sort chhoti class ko pehle rakhta hai. Phir saari rows ko class aur key se ek saath sort karo. Har class ek block hai, aur row tab chuni jaati hai jab block mein uski jagah class ki ginti se kam ho.

## Code likho

Input padho, `fair_test_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Fraction hisson ko float mein compare karna. Do barabar hisse aakhri digit mein alag ho sakte hain, aur galat class jeet jaati hai.

**Pehle exact remainder se jagah baanto, uske baad hi rows chuno.**
