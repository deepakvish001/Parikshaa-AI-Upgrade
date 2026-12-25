## Samasya

**Theek k wells khodo taaki khudai aur neeche jaane wale hoses ka kharcha sabse kam ho.**

```text
Input    Output
4 2      13
1 2 5
3 1 9
8 3 4
10 1 7
```

Field 1 aur 3 par wells ka kharcha 9 hai, aur do chhote hoses 4 jodte hain.

## Samasya samjho

- Field 1 ko hamesha apna well chahiye, kyunki uske upar kuch nahi.
- Field apne upar wale sabse paas ke well se pani leta hai, to wells list ko blocks me kaat'te hain.
- Theek `k` wells khodne hain, chahe koi well bekaar ho.

> **Note:** Wells aur fields wali table yahan bahut badi hai.

## Hal tak pahuncho

### Example 1: line me teen fields

Fields 1, 2 aur 6 par lo, har ek ko ek hose aur khudai 3. Ek well ka kharcha 3 + 1 + 5 = 9. Do wells, 1 aur 6 par, 6 + 1 = 7. Teen ka 9. Doosra well 2 bachaata hai, teesra 2 ka nuksaan karta hai.

**Kyun ye example?** Bachat sirf ghat'ti hai, to kharcha wells ki ginti me convex hai.

### Brute force

Wells ka har set try karo. Ginti aur aakhri block wala seedha DP k guna n square leta hai, 50000 ke liye namumkin.

### Optimal

Har well par fee jodo aur ginti bhool jao. Ek fee ke liye field j tak ka best kharcha uske block ke start i par minimum hai, aur wo expression j tak ke hoses me ek line hai. i badhne par slope girta hai aur query badhti hai, to hull ek deque me rehta hai. Har line ke liye pehli query rakho jahan wo jeet'ti hai; isme sirf poore numbers lagte hain aur tie kam wells se toot'ta hai. At most k wells wali sabse chhoti fee search karo aur fee guna k ghatao.

## Code likho

Input padho, `cheapestWells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dig-exactly-k-wells-down-slope-run]]

Time complexity O(n log S), S is the range of the fee hai aur extra space O(n) hai.

Aam galti: fee ko zero par rokna. Zabardasti wale extra wells ko negative fee chahiye.

**Convex cost par theek ginti ek keemat hai jise search kar sakte ho.**
