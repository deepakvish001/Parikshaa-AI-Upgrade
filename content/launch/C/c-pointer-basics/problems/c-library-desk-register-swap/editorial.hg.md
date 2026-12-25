## Samasya

**Do mote registers jaldi jagah kaise badlein, aur pages tak safe tareeke se kaise pahunchein?**

```text
Input    Output
3 5      13
1 2 3    7
7 8 9    9 13
2 3 10   NO
1        7 1
3 3
2 4 5
3 1
```

Page 3 mein 10 judkar 13 hota hai. Swap doosra register desk par laata hai, to page 1 par 7 dikhta hai, aur 13 ab cupboard wali taraf hai. Page 4 hai hi nahi.

## Samasya samjho

- `main` register ko sirf uske pointer se jaanta hai.
- Page number 1 se `m` ke bahut bahar bhi ho sakta hai.

> **Note:** `add_to` amount ko `const int *` se leta hai, to padh sakta hai par badal nahi sakta.

## Hal tak pahuncho

### Example 1: lagataar do swaps

Maano desk pointer register P par hai aur cupboard pointer register Q par. `swap_books` P bachata hai, `*desk` mein Q likhta hai, phir `*cupboard` mein bacha hua P. Doosri call wahi karke P ko wapas laati hai. Har call teen assignments hai.

**Kyun ye example?** kaam mein pages ki ginti kahin aati hi nahi.

### Brute force

Numbers page by page swap karo. Output sahi hai, par 100000 pages ke 150000 swaps matlab pandrah arab moves, jo bahut slow hai.

### Optimal

Dono arrays apni jagah reh sakte hain; sirf unke naam badalte hain. `&desk` aur `&cupboard` pass karo, aur `int *` temporary se `*desk` ko `*cupboard` se badlo. `page_of` `book + (i - 1)` banane se pehle `i < 1 || i > m` check karta hai, to koi pointer array ke bahar nahi jaata. `add_to` pehle NULL check karta hai. Har command constant time leta hai.

## Code likho

Input padho, `swap_books` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + m) hai aur extra space O(1) hai.

Aam galti: `*desk = *cupboard; *cupboard = *desk;` likhna, jisse dono pointers ek hi register par reh jaate hain.

**Jab sirf role badle, pointers swap karo aur data rehne do.**
