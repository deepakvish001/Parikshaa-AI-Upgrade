## Samasya

**Zyada se zyada ek band station chuno taaki sabse bada zone jitna ho sake utna bada bane.**

```text
Input       Output
5 4         2 14
4 5 3 2 6
1 0 1 1 0
1 2
2 3
3 4
4 5
```

Station 2 riders 4 aur 5 wale zones ko chhoota hai aur apne 5 laata hai, to juda hua zone 14 ka hai.

## Samasya samjho

- Zone me sirf open stations hote hain.
- Band station ke ek hi zone me do links ho sakte hain.
- Station `0` ka matlab hai ki kuch na kholna hi sabse achha hai.

> **Note:** Station kholne se sirf uske paas wale zones badalte hain. Baaki zones waise hi rehte hain.

## Hal tak pahuncho

### Example 1: ek station jiske do links ek hi zone me hain

Zone A me 5 riders hain aur wo band station X se do links se juda hai. X ka 1 rider hai. X kholne par 6 banta hai, 11 nahi, kyunki A ek hi zone hai.

**Kyun ye example?** Isse dikhta hai ki har padosi zone ko ek hi baar ginna hai.

### Brute force

Har band station ko baari se kholo aur poora metro search karo. 10000 band stations par ye karib 500 million steps hai.

### Optimal

Open stations par ek baar search karo aur har zone ka total rakho. Phir band station ke liye uske riders aur har alag padosi zone jodo, zone ko is station se used mark karo. Har link ginti ke kuch hi baar dekha jaata hai. Station tabhi rakho jab strictly better ho.

## Code likho

Input padho, `reopenStation` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reopen-one-station-for-riders-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: zone ko har link ke liye jodna, ya totals ko 32-bit integer me rakhna.

**Hisse ek baar label karo, phir har single badlaav ko uske neighbours se parkho.**
