## Samasya

**Dono siron se ek rang ke group utaarne ke baad kam se kam kitne jhande bach sakte hain.**

```text
Input        Output
caabzdbaac   2
```

Sire c aur c hain, to dono jaate hain. Phir left ke a a aur right ke a a jaate hain, aur phir dono taraf se b. z aur d alag letters ke saath bachte hain, to jawab 2 hai.

## Samasya samjho

- Dono groups khaali nahi hote aur unka letter ek hi hota hai.
- Dono groups me koi jhanda common nahi, to akela ek jhanda kabhi nahi utarta.
- Dono groups ka size alag ho sakta hai.

> **Note:** Kisi letter ke zyada jhande hatana hamesha theek hai, kyunki naye sire aage ki chaalon ke liye kabhi bure nahi hote.

## Hal tak pahuncho

### Example 1: alag lambai ke runs

`aaabca` lo. Dono sire a hain. Left ke teeno a aur right ka ek a hatao. bc bachta hai, jiske sire alag hain. Jawab 2 hai.

**Kyun ye example?** Dono taraf ke runs ki lambai alag hai. Har taraf se ek-ek jhanda hatane wala jaldi ruk jayega.

### Brute force

Har step par har left size aur right size try karo aur dekhi hui lines yaad rakho. 100000 jhandon ke liye ye bahut slow hai.

### Optimal

`i` ko left sire par aur `j` ko right sire par rakho. Jab tak `i < j` aur dono par same letter `c` hai, `i` ko saare `c` ke aage le jao, phir `j` ko saare `c` ke peeche. Bache jhande `j - i + 1` hain. Ek hi run sab kuch dhak le to pointers cross ho jaate hain aur jawab 0 hai. Har pointer ek hi taraf chalta hai, to time linear hai.

## Code likho

Input padho, `shortestRow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-trim-matching-end-flag-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `i` aur `j` barabar hone par bhi loop chalana. Isse akela jhanda utar jaata hai, jo kisi chaal me allowed nahi.

**Dono sire mil jaayen to poora run dono taraf se lo, par akele jhande ko kabhi nahi.**
