## Samasya

**Wo sets gino jo bags ke kisi group ka common hissa hain.**

```text
Input   Output
3 3     4
7 3 5
```

Bags 3 aur 5 me sirf nutrient 0 common hai, isliye base 1 aata hai. 7 ke saath baaki pairs se phir 3 aur 5 milte hain. To bases hain 1, 3, 5 aur 7.

## Samasya samjho

- Ek number nutrients ka set hai, aur bit `j` nutrient `j` ke liye hai.
- Numbers ka AND sets ka common hissa hai.
- Sirf alag-alag results ginte hain.

> **Note:** Groups ki ginti bahut badi hai, par possible bases zyada se zyada `2^m` hain. Isliye har possible base ko ek baar check karte hain.

## Hal tak pahuncho

### Example 1: chaar nutrients aur teen bags

4 nutrients ke saath bags 7, 11 aur 13 lo. Base 1 check karo: teeno bags me wo hai aur unka AND 1 hai, to ye base hai. Base 2 check karo: bags 7 aur 11 me wo hai, unka AND 3 hai, to 2 base nahi hai. Set 3 base hai. Kul 7, 11, 13, 3, 5, 9 aur 1 bases hain.

**Kyun ye example?** Isse dikhta hai ki ek set kai bags ke andar hokar bhi base nahi hota, kyunki un sab me ek aur nutrient common hai.

### Brute force

Ab tak bane saare bases rakho aur har naye bag ko har base se AND karo. 262144 bases aur 100000 bags ho sakte hain, yani karib 2.6 times 10^10 steps.

### Optimal

Base `v` banane ke liye sirf `v` wale bags le sakte ho. Zyada bags lene se AND se nutrients sirf hatte hain, to sabse accha try sabko lena hai. Unke AND me `v` hamesha hota hai. Isliye `v` tabhi base hai jab wo AND `v` ke barabar ho. Har bag ke liye `common[x] = x` aur baaki jagah `-1` se shuru karo. Har bit ke liye bit ke bina wala set, bit wale set ke saath AND leta hai. Saare bits ke baad `common[v]` un sab bags ka AND hai jinme `v` hai. Jis set ka koi bag nahi, wo `-1` hi rehta hai aur gina nahi jaata.

## Code likho

Input padho, `countBases` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:common-part-of-fertiliser-bags-run]]

Time complexity O(n + 2^m · m) hai aur extra space O(2^m) hai.

Aam galti: `-1` ki jagah full set se shuru karna. Tab full set bina aise bag ke bhi gin liya jaata hai.

**Groups se jawab banane ke bajaye har possible jawab ko ek saath check karo.**
