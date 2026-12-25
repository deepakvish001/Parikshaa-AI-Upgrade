## Samasya

**`D` se wo sabse pehla din batao jiska remainder har kyaari ko chalta ho.**

```text
Input   Output
1       32
3 10
3 1 2
4 0 3
5 2 2
```

Kyaari 3 se 5 se remainder 2 tay hai. Kyaari 1 aur 2 do do chunaav deti hain, to chaar poore systems bante hain. 10 se unke pehle din compare karne par 32 sabse chhota hai.

## Samasya samjho

- `m_i` kyaari `i` ka cycle hai, aur `u_i`, `v_i` do allowed remainders.
- Din kam se kam `D` hona chahiye.
- `-1` ka matlab hai ki remainders ka koi chunaav aapas me nahi milta.

> **Note:** Har kyaari ka ek chunaav ise remainders ka ek aam system bana deta hai.

## Hal tak pahuncho

### Example 1: common factor wali do kyaariyaan

Cycles 6 aur 4 lo, allowed {1, 2} aur {0, 3}, aur `D = 0`. 6 se remainder 1 odd hai, to 4 se 3 chahiye: din 7. 6 se remainder 2 even hai, to 4 se 0 chahiye: din 8. Jawab 7.

**Kyun ye example?** Chaar me se aadhe chunaav namumkin hain, aur common factor 2 batata hai kaunse.

### Brute force

`D`, `D+1` aise try karo. Poora period 10^18 din ka ho sakta hai.

### Optimal

Recursion me kyaari dar kyaari ek remainder chuno. Juda hua remainder `x` aur period `L` rakho. Nayi kyaari ke liye `(want − x)` ko `gcd(L, m)` se divide hona chahiye, phir modular inverse naya `x` deta hai. Same shuruaat wale chunaav kaam baantte hain, to kul kareeb 2^17 merges hote hain. Leaf par `D` se pehla din `D + ((x − D) mod L)` hai.

## Code likho

Input padho, `sprayDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-spray-suits-every-bed-run]]

Time complexity O(2^k · log) per case hai aur extra space O(k) hai.

Aam galti: sirf sabse chhota remainder rakhna. Wo `D` se neeche ho sakta hai, aur koi doosra chunaav `D` ke baad pehle din de sakta hai.

**Remainders ke upar kuch do-raste wale chunaav hon to: sab try karo, aur prefixes baanto.**
