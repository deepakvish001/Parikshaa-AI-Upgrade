## Samasya

**Akele letters aur seedhi ya ulti copies se title sabse kam keemat me banao.**

```text
Input   Output
abcba   13
3 4
```

Teen letters 9 ke, aur aakhri do letters ab ka ulta hain, ek copy 4 ki.

## Samasya samjho

- Copy `b` ki hai, chahe kitni bhi lambi ho.
- Source poora pehle se chhapa hona chahiye.
- Padhne ki dono dishayein allowed hain.

> **Note:** Ek letter ki copy bhi copy hai, aur jab b, a se chhota ho to kaam aati hai.

## Hal tak pahuncho

### Example 1: ek mirror wala shabd

abba ke liye a = 5 aur b = 3 lo. a aur b chhaapo, 10. Phir ba, ab ko ulta padhna hai, ek copy 3 ki. Total 13, jabki chaar letters 20 ke.

**Kyun ye example?** Isse dikhta hai ki ulta padhne se wo copies milti hain jo seedhi search chhod deti hai.

### Brute force

Har start aur end ke liye chhape hisse me block dhoondho. 3000 letters par ye karib n cube kaam hai.

### Optimal

longest[i] wo sabse lamba block ho jo i se shuru hokar wahan copy ho sake. Wo kam se kam longest[i − 1] − 1 hota hai, to use step-step badha bhi sakte ho. Usse chhota har block bhi chalta hai. Prefix badhne par uski keemat kabhi ghatti nahi, isliye har end ke liye bas wahan pahunchne wala sabse pehla start chahiye, ya ek aur letter. Common endings ki table, seedhi aur mirror wali, saari longest values n square time me deti hai.

## Code likho

Input padho, `printCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:title-stamps-read-both-ways-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: copy ko us hisse par overlap hone dena jise wo abhi chhaap rahi hai. Source step se pehle poora hona chahiye.

**Jab lambe chunav me saare chhote shaamil hon, to har start ki sirf sabse door ki pahunch rakho.**
