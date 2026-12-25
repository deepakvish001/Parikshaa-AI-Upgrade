## Samasya

**Saare friend groups ke ek banne tak shaamon ki expected ginti nikalo.**

```text
Input   Output
3       2.500000000
1 1 1
```

Teen akele actors me pehla pair hamesha do ko jodta hai. Uske baad 3 me se sirf 2 pairs kaam ke hain, to doosra merge 3/2 shaam leta hai, kul 2.5.

## Samasya samjho

- Har shaam actors ka pair chuna jaata hai, groups ka nahi.
- Ek hi group ke andar ka pair ek shaam leta hai aur kuch nahi badalta.
- Jawab real number hai; chhoti galti chalti hai.

> **Note:** Kaun kis group me hai se farak nahi padta, sirf groups kitne bade hain.

## Hal tak pahuncho

### Example 1: chaar actors, sab akele

Sizes 1,1,1,1 se har pair kaam ka hai: 1 shaam. 2,1,1 se 6 me se 5 pairs kaam ke hain: 4 se 3,1 banta hai aur 1 se 2,2. 3,1 ka wait 6/3 = 2 hai aur 2,2 ka 6/4 = 1.5. To 2,1,1 ko (6 + 4·2 + 1.5)/5 = 3.1 chahiye, aur start ko 4.1.

**Kyun ye example?** Ye sabse chhota case hai jahan do alag merges alag chances se ho sakte hain.

### Brute force

Har actor ka group yaad rakho. Aise splits ki ginti Bell number hai, 40 actors ke liye pahunch se bahut bahar.

### Optimal

Same sizes wale saare splits ka jawab ek hi hai, aur 40 ke sirf 37338 partitions hain. Kisi state me `T = n(n−1)/2` saare pairs aur `M` groups ke beech ke pairs hon. To `E = 1 + (T−M)/T · E + Σ w/T · E(next)`, jahan `w` us merge ko karne wale actor pairs ginta hai. `E` solve karne par `E = (T + Σ w · E(next)) / M`. Do alag sizes `x` aur `y` ke liye `w` hai `cnt[x]·cnt[y]·x·y`; barabar sizes ke liye `cnt[x]·(cnt[x]−1)/2·x²`. Har merge groups ki ginti ghatata hai, to simple memoized recursion kaam karta hai.

## Code likho

Input padho, `expectedEvenings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:troupe-groups-until-one-run]]

Time complexity O(P · n²), P is the number of partitions of n (37338 for 40) hai aur extra space O(P · n) hai.

Aam galti: Do groups ko barabar chance se chunna, ya same size ke do groups ke liye `cnt[x]²` pairs ginna.

**Jab log ya groups interchangeable hon, to state sirf sizes ka multiset hai.**
