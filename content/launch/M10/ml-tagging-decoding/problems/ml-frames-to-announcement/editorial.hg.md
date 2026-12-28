## Samasya

**Har frame ke best symbol se text padho, aur har symbol ki jagah aur confidence batao.**

```text
Input            Output
1                3
6 3 0            2 0 1 0.848215
0.00 0.00 2.00   2 3 3 0.786986
0.00 0.00 3.00   1 4 4 0.422319
1.00 0.00 0.00
0.00 0.00 2.00
0.00 1.00 1.00
4.00 0.00 0.00
```

Vijeta 2 2 0 2 1 0 hain, isliye teen runs bachte hain: symbol 2 frames 0 se 1 mein, symbol 2 frame 3 mein aur symbol 1 frame 4 mein.

## Samasya samjho

- Run matlab bagal bagal ke frames jinka vijeta ek hi hai.
- Blank ka run letters ko alag karta hai aur phir gayab ho jaata hai.
- Confidence probabilities ka mean hai, scores ka nahi.

> **Note:** Har frame ka best symbol ek jaldi wali reading hai. Ye hamesha sabse sambhav text nahi hota, kyunki kai frame paths ek hi text likh sakte hain.

## Hal tak pahuncho

### Example 1: do baar aaya letter

Frames `a a - a b`, blank hai `-`. Runs: `a` (0 se 1), `-` (2), `a` (3), `b` (4). Blank run hatao to `a a b` bachta hai. Blanks pehle hatao to `a a a b` milta hai aur jodne par `a b`: ek letter kho gaya.

**Kyun ye example?** Isme dono kram saath saath dikhte hain, aur sirf ek doosra letter bachata hai.

### Brute force

Khule runs ki list ke saath frame dar frame chalo. Ye sahi aur aasaan hai, par lambi recording par Python mein dheema.

### Optimal

Har frame se uska sabse bada score ghatao, taaki koi power 1 se upar na jaaye. Tab vijeta ki power theek 1 hai aur uski probability hai ek bata us frame ka sum. Jo frame pehle wale se alag ho us par nishaan lagao, nishaanon ke beech mean lo, aur blank runs sabse ant mein hatao.

## Code likho

Input padho, `read_frames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · K) hai aur extra space O(T · K) hai.

Aam galti: Poori recording ka sabse bada score ghatana. Tab dheeme frame mein sirf zero bachte hain aur uski probabilities `nan` ho jaati hain.

**Blank ko jaane se pehle apna kaam karne do.**
