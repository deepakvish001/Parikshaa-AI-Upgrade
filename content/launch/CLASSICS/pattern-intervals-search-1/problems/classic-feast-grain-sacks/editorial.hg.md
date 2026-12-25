## Samasya

**Kam se kam k ghar chuno, koi do padosi nahi, taaki sabse bhaari bori sabse halki ho.**

```text
Input           Output
6 3             8
5 20 8 30 6 9
```

Boriyan 5, 20, 8, 30, 6, 9 me 5, 8 aur 6 ka chunav chalta hai. 8 se neeche sirf 5 aur 6 wali boriyan bachti hain, yaani do hi ghar.

## Samasya samjho

- Sirf sabse bhaari chuni hui bori maayne rakhti hai, total nahi.
- `k` se zyada ghar chunna allowed hai, par kabhi fayda nahi deta.
- `k` zyada se zyada `(n + 1) / 2` hai, isliye chunav hamesha mumkin hai.

> **Note:** Sawaal ulta karo: pehle ghar chunne ke bajaye pehle limit chuno aur phir poochho ki wo chalti hai ya nahi.

## Hal tak pahuncho

### Example 1: saat ghar

4, 9, 3, 8, 2, 2, 7 aur k = 3 lo, limit 4. Ghar 1 (4) lo, ghar 2 chhodo, ghar 3 (3) lo, ghar 4 chhodo, ghar 5 (2) lo. Teen ghar ho gaye, to limit 4 chalti hai.

**Kyun ye example?** Isse dikhta hai ki ghar milte hi le lete hain aur phir uske padosi ke upar se kood jaate hain.

### Brute force

k gharon ka har set try karo, padosi wale hatao, aur sabse halki bhaari bori rakho. Sets ki ginti phat padti hai, 30 ghar bhi bahut hain.

### Optimal

Agar limit `m` chalti hai to usse badi har limit bhi chalti hai. Isliye sabse chhoti aur sabse badi bori ke beech `m` par binary search karo. `m` jaanchne ke liye bayein se daayein chalo, bori `m` tak ho to ghar lo aur do jagah aage koodo. Sabse pehla mumkin ghar lena safe hai: aage ke liye sabse zyada jagah bachti hai. Kharcha `n` guna lagbhag 20 round hai.

## Code likho

Input padho, `smallestLimit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-feast-grain-sacks-run]]

Time complexity O(n log V), V is the largest sack hai aur extra space O(1) hai.

Aam galti: sabse halke ghar se shuru karke chunna. Beech ka ek halka ghar un do gharon ko rok sakta hai jo saath me chahiye the.

**Jab sabse badi value ko chhota karna ho, to value guess karo aur jaancho.**
