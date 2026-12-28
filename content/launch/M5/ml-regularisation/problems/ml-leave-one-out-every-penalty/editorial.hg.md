## Samasya

**Bahut si penalties ke liye har row ko aise model se test karo jisne use nahi dekha, bina un saare models ko seekhe.**

```text
Input   Output
1       7.710000000 4.200000000
3 1 1
1
2
3
2 3 7
2
```

Saari rows wala model -0.75, -1 aur 1.75 se chookta hai. Chhupne par galtiyan badi hain, -1.8, -1.5 aur 4.2, aur sabse zyada kinare wali rows ki badhti hain.

## Samasya samjho

- Base bhi kheenchav mein hissa leta hai, har row ke liye `1/n`.
- Row chhupne par bhi penalty wahi number rehti hai, isliye dono problems bilkul mil jaati hain.
- Sabse badi galti bina sign ke maangi gayi hai.

> **Note:** Ye rule exact hai, andaza nahi. Ye har us model par chalta hai jiske guesses ek tay matrix guna `y` hain aur jiski cost squares ka sum plus weights ki penalty hai.

## Hal tak pahuncho

### Example 1: sample 1 ki pehli row

Centred clue -1, 0, 1 hai aur uski squared length 2. Row 1 ka kheenchav 1/3 + 1 / (2 + 2) = 7/12 hai. Uski aam galti -0.75 hai, aur -0.75 / (5/12) = -1.8.

**Kyun ye example?** Ek division se wahi number milta hai jo sample 1 mein dobara seekhkar mila tha.

### Brute force

`n · L` models seekho. Ye 100 equations wale 200,000 systems hain, har ek 1,000 rows se bana hua.

### Optimal

Row `i` chhupao aur uske guess ko `g` kaho. `y_i` ki jagah `g` rakho: row ke bina wala model ab bhi sabse achha hai, kyunki nayi row ka koi kharcha nahi. Isliye `y_i` ka `g - y_i` jitna badlaav poore model ka guess `i` par `g` tak le jaata hai, aur use badlaav ke `h` guna hilata hai. Isse `y_i - g` wahi hai jo aam galti ko `1 - h` se divide karne par milta hai. Centred table ka ek `svd` saari penalties ki galtiyan aur kheenchav `n × r × L` size ke products se deta hai.

## Code likho

Input padho, `leave_one_out` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d · min(n, d) + n · min(n, d) · L) hai aur extra space O(n (d + L)) hai.

Aam galti: Base ka `1/n` bhool jaana. Badi tables par farq chhota hota hai, isliye jaldi wale test mein dikhta nahi.

**Jo row zor se kheenchti hai wo apni galti chhupati hai; use us hisse se divide karo jo wo khud nahi samjhaati.**
