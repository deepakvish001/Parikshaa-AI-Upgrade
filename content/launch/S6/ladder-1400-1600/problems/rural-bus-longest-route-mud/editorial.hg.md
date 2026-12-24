## Samasya

**Village tree me sabse lamba path nikalo jisme do mud roads saath-saath na hon.**

```text
Input   Output
5       16
1 5 1
1 7 1
2 3 0
1 8 0
```

Gaon 1 ke do mud roads saath nahi le sakte. Best route gaon 2 wali mud road aur gaon 5 wali tar road leta hai, 16 km.

## Samasya samjho

- Route ek path hai, to wo zyada se zyada ek baar, apne top gaon par, mudta hai.
- Mud wala niyam top gaon par milne wali do roads par bhi lagta hai.
- Akela gaon bhi route hai, length 0.

> **Note:** Gaon ka number apne parent se bada hai, to ulta chalne par saare children pehle poore ho jaate hain.

## Hal tak pahuncho

### Example 1: ek gaon par teen roads

Gaon 1 par 7 mud, 6 mud aur 2 tar ki roads hain. Do sabse lambi 7 aur 6 hain, par dono mud. To 7 ko tar ke saath jodo: 9. Ye 6 aur tar wale 8 se bada hai.

**Kyun ye example?** Do sabse lambi branches hamesha saath allowed nahi hoti.

### Brute force

Har gaon se saare allowed raaston par chalo. 40000 gaon me ye ek billion se zyada steps hain.

### Optimal

Branch wo path hai jo gaon se ek child ke through neeche jaata hai. Uski length road plus best continuation hai: tar ke baad child ki koi bhi branch, mud ke baad sirf tar se shuru hone wali. Parent par do numbers rakho, best branch aur best tar-first branch. Nayi mud branch doosre se judti hai, nayi tar branch pehle se. Nayi branch jodne se pehle answer update karo, taaki dono taraf alag children hon.

## Code likho

Input padho, `longestRoute` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rural-bus-longest-route-mud-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: branch ke andar mud rule lagana, par jahan do branches milti hain wahan bhool jaana.

**Tree DP me pehle edge ke har type ke liye ek best value rakho.**
