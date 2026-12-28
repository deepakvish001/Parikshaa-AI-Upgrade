## Samasya

**Saari books ko aise average se lagao jisme library ke apne average par `m` khayali ratings judi hon, aur sabse achhi `k` return karo.**

```text
Input         Output
1             1 0 3
6 4 2 3       4.555555556 4.444444444 4.166666667
0 1 1 1 1 2
5 5 4 5 5 1
```

Book 1 ki chaar ratings hain aur wo apne 4.75 ka zyada hissa bacha leti hai, book 0 ki ek rating hai aur wo 5 se 4.4444 par khinch jaati hai, isliye book 1 aage hai.

## Samasya samjho

- $\mu$ ratings ka average hai, isliye popular book ka usme zyada wazan hai.
- Chup book ko theek $\mu$ milta hai aur wo napasand book se upar aa sakti hai.
- `m = 0` par score seedha average hai, aur sirf tabhi neeche 0 aa sakta hai.

> **Note:** `m` batata hai ki kitni asli ratings ke baad book ka apna average library ke average jitna gina jaaye. Jahan bhi chhoti ginti dhokha deti hai wahan yahi roop milta hai: ek innings ke baad ka batting average, ya ek review wali nayi dukaan.

## Hal tak pahuncho

### Example 1: school ki ek shelf

Ratings: book 0 ki 5; book 1 ki 4, 4, 5; book 2 ki 2. Average 20 / 5 = 4 hai. m = 1 par: book 0 ko (5 + 4) / 2 = 4.5, book 1 ko (13 + 4) / 4 = 4.25, book 2 ko (2 + 4) / 2 = 3. m = 6 par: 4.1429, 4.1111 aur 3.7143.

**Kyun ye example?** Ek vote ki badhat jaldi ghatti hai: m = 1 par 0.25 aage, m = 6 par sirf 0.03 aage.

### Brute force

Har book ke liye poora log ek baar padho. 80,000 ratings aur 20,000 books par ye 1.6 billion baar dekhna hai.

### Optimal

`np.bincount` ek baar mein saari ginti deta hai, aur stars ko weights banakar doosri baar saare sums. `minlength` chup books ki jagah bachata hai. Scores poore arrays par nikaalo, round karo, aur negative scores ka stable sort karo, taaki barabar books index ke kram mein rahein.

## Code likho

Input padho, `first_shelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + n_books log n_books) hai aur extra space O(n_books) hai.

Aam galti: $\mu$ ke liye books ke averages ka average lena. Tab ek rating wali book ki baat hazaar rating wali book ke barabar ho jaati hai.

**Chhoti ginti par thoda hi bharosa karo, aur kitna thoda, ye `m` se batao.**
