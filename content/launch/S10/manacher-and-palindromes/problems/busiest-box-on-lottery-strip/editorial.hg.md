## Samasya

**Ek box me aane wale palindrome blocks ki sabse badi ginti, aur kitne boxes wahan tak pahunchte hain.**

```text
Input   Output
1221    3 2
```

`1221` me box 2, `2`, `22` aur `1221` me hai, to load 3. Box 1 sirf `1` aur `1221` me hai.

## Samasya samjho

- Block apne andar ke har box ke liye ek baar ginta hai.
- Dono outputs load ke baare me hain, blocks ke nahi.
- Load 2^31 se upar ja sakta hai, isliye 64 bit lo.

> **Note:** Ek centre ke saare blocks sabse lambe wale ke dono sire kaatne se bante hain.

## Hal tak pahuncho

### Example 1: paanch barabar digits ka ek centre

`66666` ke beech wale centre par length 5, 3 aur 1 ke blocks hain. Milkar wo paanch boxes me 1, 2, 3, 2, 1 jodte hain: pehle upar, phir neeche.

**Kyun ye example?** Isse wo shape dikhti hai jo chaar marks ko banani hai.

### Brute force

Har block test karo aur uske har box me 1 jodo, jo karib n^3 kaam hai.

### Optimal

Pehle har centre ka sabse lamba palindrome nikalo, sabse daayein wale ke andar mirrored radius dobara use karke. Maano wo `first` se `last` tak hai aur usme `half` nested blocks hain. Box dar box unka jod `half` boxes tak 1-1 badhta hai, flat rehta hai, aur `half` boxes tak 1-1 ghatta hai. To slope `first` par +1, `first+half` par -1, `last-half+2` par -1, aur `last+2` par +1 badalti hai. Saare centres ke baad ek running sum slope deta hai aur doosra load.

## Code likho

Input padho, `busiestBox` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:busiest-box-on-lottery-strip-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har centre ka sirf sabse lamba block mark karna.

**Nested ranges ek trapezium jodte hain, aur second difference use constant time me bana deta hai.**
