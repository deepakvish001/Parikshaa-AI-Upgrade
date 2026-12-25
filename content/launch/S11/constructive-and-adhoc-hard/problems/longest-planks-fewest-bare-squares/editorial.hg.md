## Samasya

**`n × m` farsh par `1 × k` takhte aise bichhao ki kam se kam khane khali rahein, aur naksha banao.**

```text
Input   Output
1       ||||||
6 6 4   ||||||
        ||||||
        ||||||
        ----..
        ----..
```

`n = m = 6` aur `k = 4` me columns 4 rows tak khade takhte lete hain, aur neeche ki do rows ek-ek leta takhta. 2 × 2 ka kona khali rehta hai, aur isse behtar koi farsh nahi.

## Samasya samjho

- Har takhta ek row ya ek column ke `k` khane hai.
- Khali khano ki ginti sabse kam honi chahiye.
- Poore takhton me batne wala koi bhi naksha chalega.

> **Note:** Jab ek side `k` se chhoti ho, to saare takhte doosri side ke saath letenge.

## Hal tak pahuncho

### Example 1: ek kamra jahan pattiyan best nahi

5 × 5 aur `k = 3` lo. Pattiyan 2 × 2 ka kona, yaani 4 khali khane chhodti hain. Iski jagah upar baayein do lete takhte, upar daayein do khade, neeche daayein do lete aur neeche baayein do khade lagao, windmill ki tarah. Sirf beech ka khana khali rehta hai.

**Kyun ye example?** Isse dikhta hai ki seedha tareeka haraaya ja sakta hai, aur kitne se.

### Brute force

Har khane ko khali, leta shuru ya khada shuru maan kar aazmao. Ye exponential hai aur karib 30 khano par ruk jata hai.

### Optimal

`r = n mod k` aur `s = m mod k` lo. Khane `(i, j)` ko `(i + j) mod k` se rangne par pata chalta hai ki koi farsh `r*s` aur `(k-r)*(k-s)` me se chhote se kam khane khali nahi chhod sakta. Poori pattiyan `r*s` deti hain. `r + s > k` ho to `(k+r)` × `(k+s)` kone me windmill banao; uska chhed `(k-r)` × `(k-s)` hai. Baaki kamra aise tukdon me batta hai jinki ek side `k` se bhaag hoti hai.

## Code likho

Input padho, `layPlanks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-planks-fewest-bare-squ-run]]

Time complexity O(n·m) hai aur extra space O(n·m) hai.

Aam galti: ye maan lena ki bacha hua hamesha `r*s` hi hota hai.

**Ek chhed ke chaaron taraf ghoomti pattiyan seedhi pattiyon ko hara sakti hain.**
