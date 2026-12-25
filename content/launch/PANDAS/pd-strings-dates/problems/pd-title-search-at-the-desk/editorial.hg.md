## Samasya

**Kaunse titles mein type kiya hua text hai, letter case chhod kar?**

```text
Input              Output
1                  2|Maths Magic|Fun with maths|
3
maths
|Maths Magic|
|The Sea|
|Fun with maths|
```

Case chhod do to `Maths Magic` aur `Fun with maths` dono mein `maths` hai, aur `The Sea` mein nahi.

## Samasya samjho

- Query plain text hai, pattern kabhi nahi.
- Bahar ke spaces galat typing hain, isliye print nahi hone chahiye.

> **Note:** title ke andar ke spaces uska hissa hain.

## Hal tak pahuncho

### Example 1: plus sign wala title

`  AB+ notes ` aur `abbb` mein `b+` dhoondo. Pehle strip: `AB+ notes` aur `abbb`. Bina case ke plain text mein `b+`, `AB+ notes` ke andar hai par `abbb` mein nahi. Pattern ki tarah `b+` matlab ek ya zyada `b`, aur `abbb` galti se match ho jaata.

**Kyun ye example?** query ko pattern padho to ek character ka matlab poora badal jaata hai.

### Brute force

Dono text lower karo aur har title ki har starting position try karo. Sahi hai, par pandas ye poore column ke liye ek line mein karta hai.

### Optimal

Pehle column par `str.strip()` chalao, taaki search aur output dono saaf titles par hon. Phir `str.contains(query, case=False, regex=False)` true aur false ka column deta hai. Usse column filter karke rows list mein return karo; order waisa hi rehta hai.

## Code likho

Input padho, `search_titles` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(n) hai.

Aam galti: `regex=False` bhoolna, jisse `.` kuch bhi match karta hai aur `(2)` sirf `2` se match ho jaata hai.

**User ka text sirf text ho to pattern engine band rakho.**
