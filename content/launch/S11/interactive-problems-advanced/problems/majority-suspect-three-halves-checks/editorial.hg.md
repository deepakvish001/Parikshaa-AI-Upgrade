## Samasya

**Zyada se zyada 3n/2 comparisons me wo suspect dhundo jiska naam aadhe se zyada tips me hai.**

```text
Input         Output
6             4
4 4 7 4 9 4
```

Suspect 4 chhe me se chaar tips me hai, to wahi main suspect hai aur program 4 print karta hai.

## Samasya samjho

- `same(i, j)` bas barabar ya alag batata hai; naamon ka koi order nahi.
- Ho sakta hai koi main suspect na ho, tab -1 chahiye.
- Limit aam vote aur recount se har tip par aadha test kam hai.

> **Note:** Theek aadha kaafi nahi.

## Hal tak pahuncho

### Example 1: ek line aur ek spare box

Naam A A B A C order me lo. Tip 1 line shuru karti hai. Tip 2 uske barabar hai, spare box me. Tip 3 alag hai, to line me judti hai aur spare A peeche: line A B A. Tip 4 aakhri ke barabar, spare. Tip 5 alag, to judti hai aur spare peeche: A B A C A. Peeche jaate hue A candidate se milta hai aur C ko saath le jaata hai, phir A aur B, aur aakhri A box me. Box khaali nahi, to A jeeta.

**Kyun ye example?** Isse dono tarah ke tests dikhte hain, judna aur peeche jaana.

### Brute force

Har tip ko har doosri se milao aur gino. 100000 tips par lagbhag n^2 / 2 tests, yaani billions.

### Optimal

Aisi line rakho jisme padosi hamesha alag hon, aur line ki aakhri tip ke barabar spare tips ka box. Aakhri ke barabar tip box me jaati hai; warna line me judti hai, uske baad ek spare. Ye n - 1 tests leta hai, aur sirf line ka aakhri suspect main ho sakta hai. Phir line ki aakhri tip lo. Candidate se mile to use aur usse pehli tip, jo alag hai, hatao. Na mile to use ek spare ke saath hatao. Har test do tips hataata hai, yaani lagbhag n / 2 aur tests. Candidate tabhi jeetta hai jab spare bache.

## Code likho

Input padho, `findTip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:majority-suspect-three-halves-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: ek counter wala vote aur phir recount, jisme lagbhag 2n tests lagte hain.

**Alag pairs ko phenko, aur tips aise sajao ki kuch pairs bina pooche alag pata hon.**
