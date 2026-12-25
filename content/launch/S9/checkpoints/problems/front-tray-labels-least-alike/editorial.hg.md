## Samasya

**Har m ke liye m labels aise chuno ki saare jodon ke same shuruaati letters ka jod sabse kam ho.**

```text
Input   Output
4       0 0 1 3
ab
ac
ad
b
```

ab, ac, ad teeno letter a ke neeche hain, aur b alag hai. Do boxes tak kuch nahi lagta. a ke neeche har agla label pehle se rakhe labels ke saath wo letter share karta hai.

## Samasya samjho

- Jodaa apni common shuruaat ke har letter ke liye ek baar gina jaata hai.
- Boxes chune jaate hain, to same label wale dono liye ja sakte hain.
- Har m ka apna jawab hai.

> **Note:** Jawab running sums hain, to ek hi list sab de deti hai.

## Hal tak pahuncho

### Example 1: do gehre labels aur ek uthla

aa, ab aur c lo. Letter tree me node a ke neeche do labels hain. Wahan unki costs 0 aur 1 hain. Root unhe c ke saath milata hai, jiski cost 0 hai, aur 0, 0, 1 milta hai. Jawab 0, 0, 1 hain.

**Kyun ye example?** Isse dikhta hai ki ek letter ke neeche doosra label pehla hai jiska kuch lagta hai.

### Brute force

Boxes ka har set try karke saare jode jodo. 50000 boxes me sets ki ginti namumkin hai.

### Optimal

Labels ko letter tree me daalo. Har jodaa dono paths ke har common node par ek baar ginta hai, root ko chhodkar, to x chune labels wala node x(x-1)/2 jodta hai. Har node apne 1st, 2nd, ... label ki extra cost badhte kram me rakhta hai. Node apna agla label us child se leta hai jahan wo sabse sasta hai, yaani wo children ki lists milakar sort karta hai. Node se guzarne par kram se 0, 1, 2, ... judta hai, to list badhti hi rehti hai. Isi wajah se har baar sabse sasta lena safe hai. List utni lambi hai jitne neeche labels hain, to sab lists milakar total lambai se zyada nahi.

## Code likho

Input padho, `trayCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:front-tray-labels-least-alike-run]]

Time complexity O(L log L), L is the total length hai aur extra space O(L) hai.

Aam galti: labels ko agle letters par barabar baantna. Jo branch der se alag hoti hai wo turant alag hone wali se mehengi hai.

**Jab har extra item pichhle se mehenga ho, to costs ki sorted lists milao.**
