## Samasya

**Tree ke theek k pipes kholo, har field ki limit maante hue, sabse bade total fayde ke saath.**

```text
Input     Output
4 2       18
1 1 1 1
1 9
2 10
3 9
```

Chaar fields ki line me beech ka pipe sabse bada hai, par wo baaki dono ko chhoota hai. Dono kinaare wale pipes milkar 18 dete hain.

## Samasya samjho

- `c[v]` field `v` ke saare khule pipes ginta hai, parent wala bhi.
- Theek `k` pipes matlab kuch khole gaye pipes total ghata bhi sakte hain.
- Jab sabse badi possible ginti bhi `k` se kam ho, to `-1` print karo.

> **Note:** Pehle sabse badi possible ginti nikaalo: wahi tree DP har fayde ko 1 maankar chalao.

## Hal tak pahuncho

### Example 1: chaar fields ki line jiska beech wala pipe bhaari hai

Fayde 1, 100, 1 aur har box me ek jagah lo. Ek pipe me best 100 hai. Do pipes me beech wala band karna padta hai aur total 2 hai. Doosre pipe ka extra fayda -98 hai.

**Kyun ye example?** Isse dikhta hai ki fee negative bhi ho sakti hai.

### Brute force

k pipes ka har set try karo. 30000 pipes par ye namumkin hai, aur ginti wali tree table bhi karib n guna k ki hai.

### Optimal

Theek k pipes ka best fayda k me concave hai, kyunki ye tree ke har node par limit ke saath edges chunna hai. Har khule pipe par fee lagao. Har field ke liye pehle har child ki bina pipe wali best value lo. Pipe kholne se sudhaar hai: child ki ek jagah kam wali value, plus pipe ka fayda minus fee, minus purani value. Sabse bade positive sudhaar lo, zyada se zyada `c[v]`, aur parent pipe khula ho to `c[v] - 1`. Fee par binary search karo; fee se fee + 1 par value ki giraavat hi pipes ki ginti hai.

## Code likho

Input padho, `bestFlow` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:open-exactly-k-field-valves-run]]

Time complexity O(n log n log S), S is the largest total gain hai aur extra space O(n) hai.

Aam galti: sirf positive fees me dhoondhna, ya bhoolna ki parent pipe bhi ek jagah leta hai.

**Concave jawab par exact ginti, tree par bhi, ek fee ban jaati hai.**
