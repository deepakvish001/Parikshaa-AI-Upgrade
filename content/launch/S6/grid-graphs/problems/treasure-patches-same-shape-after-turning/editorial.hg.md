## Samasya

**Alag patch shapes gino, turn allowed aur flip nahi, aur sabse badi family ka size batao.**

```text
Input   Output
3 5     2 2
##..#
....#
###..
```

Dono jodiyan sirf ek quarter turn se alag hain, to wo ek shape hai jiske 2 patches hain. Teen squares ki line doosri shape hai.

## Samasya samjho

- Patch sirf sides se judta hai.
- Patch ko khiskaane ya ghumaane se shape nahi badalti.
- Mirror image alag shape hai, jab tak koi turn use na bana de.

> **Note:** Aisa naam jo chaaron turns ke liye same ho, ginti aasaan kar deta hai.

## Hal tak pahuncho

### Example 1: ek L aur uski mirror image

Squares (0,0), (1,0), (2,0) aur (2,1) lo. Ek turn se (0,0), (0,-1), (0,-2) aur (1,-2) milta hai, jo khiskaane par (0,2), (0,1), (0,0) aur (1,0) ban jaata hai. Mirror image (0,1), (1,1), (2,1), (2,0) chaaron turns me kabhi nahi aati.

**Kyun ye example?** Isse dikhta hai ki ghumaana aur palatna ek cheez nahi hai.

### Brute force

Har shape ka ek patch rakho aur har naye patch ko sabse chaaron turns ke saath milao. Kaam patches guna shapes ke hisaab se badhta hai.

### Optimal

Har patch par ek baar flood fill karo. Uske squares ko (r, c) se (c, -r) karke chaar baar ghumaao. Har turn ke baad aise khiskaao ki sabse chhoti row aur column 0 ho aur squares sort karo. Chaaron sorted lists me sabse chhoti ko naam maano, aur map me naam gino. Saare patches milaakar n · m se zyada squares nahi, isliye sorting sasti hai.

## Code likho

Input padho, `patchShapes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:treasure-patches-same-shape-af-run]]

Time complexity O(n · m · log(n · m)) hai aur extra space O(n · m) hai.

Aam galti: mirror wale turns bhi jod dena, ya milaane se pehle khiskaana bhool jaana.

**Shape ko ek tay naam me badlo, phir sirf naam gino.**
