## Samasya

**Map ke junctions ke types bharo, jab tracks zyadatar types ki khaas jodiyan jodte hain aur kam types pata hain.**

```text
Input                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             Output
1                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 1 2 2 0 1 2 0 0 0 2 2 0 0 1 0 1 1 1 2 2 0 1 0 2 1 1 0 1 0 2 2
3 0 40 3 3
-1 -1 1 0 0 2 -1 -1 -1 -1 1 -1 -1 -1 1 -1 -1 -1 -1 -1 -1 -1 0 2 -1 2 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1 -1
160
9 30 7 37 17 29 4 29 4 37 10 25 2 9 28 34 10 27 14 27 31 37 5 19 1 14 4 11 2 15 1 19 5 14 7 20 7 22 2 16 22 29 3 20 14 25 8 9 23 30 26 28 9 36 14 28 3 18 19 27 23 33 24 25 24 28 5 36 12 20 16 36 1 30 28 36 20 37 15 21 17 35 6 33 7 35 3 31 25 26 15 30 20 29 6 8 5 24 2 6 2 27 18 22 15 36 16 26 21 26 8 28 9 33 10 28 13 35 0 9 15 33 11 20 32 34 2 23 0 39 9 19 14 38 25 30 19 25 5 8 32 33 34 38 25 34 26 38 30 39 7 18 6 30 13 37 6 21 27 30 23 36 2 38 7 12 24 27 17 18 25 33 6 36 19 23 23 24 7 17 23 26 5 21 19 32 7 11 11 37 11 13 16 34 5 33 28 33 18 37 12 37 6 19 16 30 16 21 6 14 18 35 15 26 3 13 27 33 9 26 12 35 29 35 31 35 29 37 0 38 9 24 2 28 0 16 24 35 13 29 0 32 25 36 0 5 11 31 10 38 1 26 21 28 17 37 2 5 3 11 12 13 26 32 13 18 1 10 9 34 9 21 21 32 11 12 20 22 10 16 10 32 36 38 4 17 13 31 4 7 12 39 6 10 6 34 20 31 15 34 3 12 34 39 7 31 1 8 21 38 16 19 1 24 16 24 8 39 1 36
```

Lagbhag har track plan se hai, isliye teeno types saaf groups banate hain aur thode se padhe hue naam kaafi hain.

## Samasya samjho

- Plan chhupa hai: use har map se dobara seekhna padta hai.
- Koi type zyadatar khud se bhi juda ho sakta hai; tareeka dono ko sambhale.
- Padhe jaane wale junctions naam dete hain, par groups tracks dete hain.

> **Note:** Neighbours se aur zyada baar poochhne se fayda nahi. Do step baad type phir sahi hota hai aur teen baad galat, isliye kai steps ka average sab dhundhla kar deta hai.

## Hal tak pahuncho

### Example 1: doston ke do gaon

Types 0 aur 1 sirf ek doosre se jude hain: 0 se 1, 1 se 2, 2 se 3, 3 se 0 tracks hain, aur junctions 0 aur 2 type 0 ke hain. Vector (1, -1, 1, -1) ko neighbours par jodne se (-2, 2, -2, 2) milta hai: ye value -2 wala eigenvector hai. Iske signs hi do types hain.

**Kyun ye example?** Kaam ka eigenvalue negative hai, isliye sirf sabse bade lene se wo chhoot jaata.

### Brute force

Common neighbours se saare types ka andaaza lagao, gino ki kaunsa type kahan le jaata hai, aur andaaze sudhaaro jab tak wo tik na jaayein. Chhote maps par achha hai; bade maps par kharab shuruaat ise bhatka sakti hai.

### Optimal

Map ko matrix ki tarah likho aur tracks ki ginti se scale karo. Bina ittefaaq ke usme sirf k patterns hote, har type ki ek value, isliye size mein sabse bade k eigenvalues ke eigenvectors types ko dhote hain. Har junction k numbers wala point ban jaata hai. Har type ka centre uske padhe jaane wale junctions ke average par rakho, phir points aur centres ko baari baari hilao.

## Code likho

Input padho, `junction_kinds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Eigenvalues ko upar se sort karke negative wale chhod dena. Alag types ki jodi theek wahin dikhti hai.

**Poochho ki node ke edges kahan jaate hain, ye nahi ki uske neighbours kya hain.**
