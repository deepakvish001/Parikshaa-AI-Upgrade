## Samasya

**Har kism aur har naap ka mean aur variance fit karo, phir har anjaan paudhe ko sabse bade score se naam do.**

```text
Input         Output
1             0 -3.61208571
4 1 2 2 0.5   1 -4.30523289
0 2
0 4
1 8
1 12
5
6
```

Lambai 5 ke liye kism 0 se log 0.5 - 0.919 - 2 = -3.612 milta hai. Kism 1 se log 0.5 - 1.612 - 3.125 = -5.430, isliye kism 0 chuni gayi.

## Samasya samjho

- Variance mein us kism ke paudhon ki ginti se divide hota hai.
- `floor` sirf un variances ki jagah leta hai jo usse kam hain; baaki waise hi rehte hain.
- Print hua score chuni hui kism ka hai.

> **Note:** Score maanta hai ki ek kism ke andar naap ek doosre se independent hain, isliye har naap apna term jodta hai.

## Hal tak pahuncho

### Example 1: ek hi mean wali do kismein

Dono kismon ka mean 10 hai aur paudhe barabar hain. Kism 0 ka variance 1 hai, kism 1 ka 9. 10 par doori ke terms 0 hain aur sirf logs ginte hain: log 1 = 0 aur log 9 = 2.197, isliye kism 0 jeetti hai. 14 par terms 0 + 16 aur 2.197 + 1.778 hain, isliye kism 1 jeetti hai.

**Kyun ye example?** Yahan means kismon ko alag nahi kar sakte, sirf spread kar sakta hai.

### Brute force

Paudhon, kismon aur naapon par loop chalao aur terms ek ek karke jodo. Limits par ye laakhon dheeme Python steps hain.

### Optimal

Ek kism ki rows chuno aur columns mein upar se neeche mean aur variance lo. Isse shape `(K, D)` ki do tables milti hain. Chhote variances ko floor tak uthao. Phir anjaan paudhe, shape `(m, 1, D)`, tables ke saamne aate hain, shape `(1, K, D)`, aur sum aakhri axis par hota hai. Har paudhe aur kism ka ek score mil jaata hai.

## Code likho

Input padho, `name_plants` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(nD + mKD) hai aur extra space O(nD + mKD) hai.

Aam galti: Variance ka log ye soch kar chhod dena ki wo constant hai. Wo har kism mein alag hai, isliye jeetne wala badal jaata hai.

**Faili hui kism door tak pahunchti hai, par har jagah apni chaudai ka daam deti hai.**
