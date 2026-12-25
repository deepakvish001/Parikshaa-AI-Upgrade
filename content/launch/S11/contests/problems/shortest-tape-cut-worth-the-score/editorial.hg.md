## Samasya

**Tape ka sabse chhota tukda batao jiske word occurrences ki worth kam se kam K ho.**

```text
Input     Output
3 9       4 3
ab 4
b 1
ca 3
xabcabx
```

Cut `bcab` 9 jama karta hai, jabki teen letters ka koi cut 9 tak nahi pahunchta.

## Samasya samjho

- Jagah tabhi ginti hai jab poora word cut ke andar ho.
- Wahi word har jagah ke liye ek baar ginta hai.
- Cut badhne par worth kabhi ghatti nahi, isliye two pointers chalte hain.

> **Note:** Saari mushkil ye hai ki left end hatne par kya ghatana hai.

## Hal tak pahuncho

### Example 1: ek word wali chhoti tape

Word `ab` (value 2), tape `abab`, K = 4. Right end letter 4 tak worth 4 ke saath pahunchta hai. Letter 1 hataane se 2 jaata hai, to wo rehta hai. Jawab start 1 par length 4 hai.

**Kyun ye example?** Isse dikhta hai ki left letter tabhi hatta hai jab worth phir bhi bachi rahe.

### Brute force

Har start try karke end badhao aur har step par har word check karo. Ye cubic hai aur 100000 letters par fail.

### Optimal

Right end ki kamai: window ka Aho-Corasick state (sabse lamba suffix jo word prefix ho) rakho aur uski fail chain ka jod joddo. Left end hatne ke baad agar ye state window se lamba ho to ek fail step use theek kar deta hai. Left end ka nuksaan: reversed words par automaton banao, tape ulti padho, aur position `left` par uske fail tree me tab tak chadho jab tak depth window size se badi na rahe. Us node ka jod theek un words ki value hai jo `left` par shuru hote hain aur andar fit hote hain.

## Code likho

Input padho, `shortestCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shortest-tape-cut-worth-the-sc-run]]

Time complexity O((n + total) · log total) hai aur extra space O(total · log total) hai.

Aam galti: `left` par shuru hone wala har word ghata dena, wo bhi jo right end se aage jaate hain.

**Letter par khatam hone wale words ke liye ek automaton; letter par shuru hone walon ke liye mirrored wala.**
