## Samasya

**Har deewar ko theek dhakne wale sabse kam square posters batao.**

```text
Input   Output
1       3
2 3
```

Side 2 ka poster chhe me se chaar cells dhakta hai. Bache do cells ko side 1 ka ek-ek poster chahiye, to kul teen.

## Samasya samjho

- Har poster poori side wala square hai.
- Posters alag size ke ho sakte hain.
- Zaroori nahi ki layout poori deewar par seedhe cuts se ban sake.

> **Note:** Sides chhoti hain, isliye dhyan se kiya gaya search kaafi hai.

## Hal tak pahuncho

### Example 1: ek deewar jahan seedha chunaav jeetta hai

3 by 5 deewar lo. Side 3 ka poster teen columns dhakta hai. Bache 3 by 2 hisse me side 2 ka ek aur side 1 ke do poster lagte hain, to kul chaar. Search side 2 aur side 1 se bhi shuru karke dekhti hai, aur koi chaar ko nahi haraata.

**Kyun ye example?** Isse dikhta hai ki pehla poora layout ek seema deta hai jo baad ki branches kaatta hai.

### Brute force

Bhare hue cells ke har set ko yaad rakho aur pehle khaali cell par har square try karo. Ye sahi hai, par sets ki ginti cells ke saath do ki power me badhti hai, to sirf chhoti deewarein chalti hain.

### Optimal

Sirf har column ki bhari hui height rakho. Sabse neeche wala gap, kai hon to sabse left wala, kisi square ke kone se hi dhakega, isliye har fit hone wali side try karo, badi pehle. Achha layout jaldi mil jaata hai. Uske baad har wo branch rok do jahan ek aur poster best ginti tak pahunch jaata hai.

## Code likho

Input padho, `fewestPosters` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-wall-squar-run]]

Time complexity exponential in the worst case, tiny for sides up to 14 hai aur extra space O(m) hai.

Aam galti: hamesha sabse bada square lena, ya deewar ko seedhi lines se kaatna. 11 by 13 deewar ko 6 posters chahiye, aur seedhe cuts wala koi layout wahan tak nahi pahunchta.

**Ek tay gap bharo, aur best se prune karo.**
