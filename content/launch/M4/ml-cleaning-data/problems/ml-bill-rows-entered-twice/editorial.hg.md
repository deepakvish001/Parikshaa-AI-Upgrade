## Samasya

**Har alag row ki pehli copy rakho aur kram waisa hi chhodo.**

```text
Input     Output
2         3
5 3       107 7 2
107 7 2   102 7 2
102 7 2   107 7 3
107 7 2   2
107 7 3   9
102 7 2   4
3 1
9
4
9
```

Rows 3 aur 5, rows 1 aur 2 ki poori copy hain. Row 4 mein bill aur item wahi hain par pieces alag, isliye wo rehti hai, aur teen rows bachti hain.

## Samasya samjho

- Rows tabhi same hain jab saare `c` columns barabar hon.
- Jawab bhi `c` columns wala 2-D array hai.
- Copies ka paas paas hona zaroori nahi.

> **Note:** Asli kaam mein rows hataane se pehle poochho ki kya row imaandaari se dohra sakti hai. Bina bill number ki do barabar bikri do graahak ho sakte hain, ek galti nahi.

## Hal tak pahuncho

### Example 1: chaar entries wali shaam

Rows (8, 1), (3, 1), (8, 1), (3, 2). Alag rows pehli baar row 0, 1 aur 3 par aati hain. Value se sorted hon to (3, 1), (3, 2), (8, 1) hain, yaani rows 1, 3 aur 0. Badhte kram mein 0, 1, 3 se (8, 1), (3, 1), (3, 2) milta hai.

**Kyun ye example?** Pehli row sabse chhoti nahi hai, isliye sorted kram mein chhoda hua jawab turant galat dikhta hai.

### Brute force

Har row ko ab tak rakhi saari rows se compare karo. 20,000 alag rows par ye lagbhag 200 million row comparisons hain, plain Python mein bahut dheema.

### Optimal

Poori rows sort karne se barabar rows paas aa jaati hain, isliye padosi dekhkar har tarah ki row mil jaati hai. `np.unique` ko `axis=0` do to wo rows ke liye yahi karta hai, aur ye bhi batata hai ki har tarah ki row pehli baar kahan aayi. In jagahon ko sort karo aur unse rows chuno.

## Code likho

Input padho, `keep_first` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · c · log n) hai aur extra space O(n · c) hai.

Aam galti: `axis=0` bhool jaana. Tab table seedhi ho jaati hai aur rows nahi, akele numbers compare hote hain.

**Pehli jagahein nikalo, unhe sort karo, phir chuno: isse kisi bhi table ka kram bana rehta hai.**
