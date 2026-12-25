## Samasya

**Har din theek `step` km chalo aur roz ke posts tak ki dooriyon ka sum sabse chhota rakho.**

```text
Input        Output
5 2          12
-2 5 7 1 9
```

Raatein 2, 4, 6, 4, 6 me har baar 2 ka ek step hai. Posts se dooriyan 4, 1, 1, 3 aur 3 hain, yaani 12.

## Samasya samjho

- Wo kabhi do raatein lagataar ek hi nishaan par nahi reh sakta.
- Din `i` ke baad uske nishaan ka remainder modulo `2 · step` wahi hai jo `i · step` ka hai.
- Post aise nishaan par bhi ho sakta hai jahan wo kabhi nahi pahunchta.

> **Note:** "Theek `step`" ki jagah "zyada se zyada `step`" hota to do seedhe heaps kaafi the.

## Hal tak pahuncho

### Example 1: post jo 0 par hi rehta hai

Step 3 aur posts 0, 0 lo. Din 1 ke baad wo 3 ya -3 par hai aur 3 deta hai. Din 2 ke baad wo 0 par laut sakta hai aur 0 deta hai. Total 3 hai, jabki ruk sakne wala vyapari 0 deta.

**Kyun ye example?** Isse dikhta hai ki seedhi slope trick kam jawab kyun deti hai.

### Brute force

Har pahunch wale nishaan ka cost rakho. Din `i` ke baad aise `i + 1` nishaan hain, yaani 100000 dino me karib 5 · 10^9 steps.

### Optimal

Ek din par sirf ek grid ke nishaan kaam ke hain, jiski chaudai `2 · step` hai. Is grid par sabse kam cost convex hai, aur ek din ki chaal do padosiyon me se behtar leti hai, isliye girne wala hissa `-step` se aur chadhne wala hissa `+step` se khisakta hai. `lo` aur `hi` ke beech wale post ki doori dono par mudti hai. `2 · step` se guna karke wo `(hi - post) · |x - lo| + (post - lo) · |x - hi|` hai. To weights wale bend points do heaps me rakho. 0 par bahut bade weight ki deewar shuruaat ko fix karti hai.

## Code likho

Input padho, `porterCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pepper-trader-never-rests-run]]

Time complexity O(n · step · log n) hai aur extra space O(n · step) hai.

Aam galti: post ko sabse paas ke grid nishaan par khiska dena. `lo` aur `hi` ke beech ka slope galat ho jaata hai.

**Agar function saare numbers par convex nahi hai, to aisa grid dhoondho jis par wo convex ho.**
