## Samasya

**Har job ke liye kits ki wo trios gino jinke union me saare zaroori tools hon.**

```text
Input     Output
4 3 3     3 4 4
1 2 4 3
7 3 0
```

Chaar trios hain (1,2,4), (1,2,3), (1,4,3) aur (2,4,3), kit ke numbers se likhi hui. Sirf (1,2,3) me tool 2 nahi hai, to job 7 ko 3 milta hai.

## Samasya samjho

- Ek number tools ka set hai, aur numbers ka OR unka union hai.
- Teen alag kits chunte hain, bina kram ke.
- Ginti karib 3.6 times 10^13 tak ja sakti hai.

> **Note:** Union wali shart seedhe ginna mushkil hai, par "trio ki kisi kit me tool j nahi" aasaan hai, kyunki ye har kit par alag se shart hai.

## Hal tak pahuncho

### Example 1: do tools aur chaar kits

Kits 1, 1, 2 aur 0 hain aur job 3 hai. Saari trios: 4. Tool 0 ke bina trios kits 2 aur 0 se banengi: koi nahi. Tool 1 ke bina trios kits 1, 1 aur 0 se: ek. Dono ke bina sirf kit 0: koi nahi. To 4 − 0 − 1 + 0 = 3.

**Kyun ye example?** Isme jodne-ghatane ke chaaron terms aa jaate hain.

### Brute force

Har job ke liye saari trios try karo. 60000 kits me ek job ke liye hi 3.6 times 10^13 trios hain.

### Optimal

Tools ka ek set `t` fix karo. Trio `t` ke saare tools tabhi miss karti hai jab har kit `t` ke complement ke andar ho. Aisi `c` kits hon to `C(c, 3)` trios hain. Har set ke liye `c` har bit ke ek pass se gino. Trio `r` ko tabhi cover karti hai jab `r` ka koi tool miss na ho, to inclusion-exclusion se jawab `r` ke andar har `t` par `(-1)^|t| · C(c, 3)` ka jod hai. Ye phir subsets ka jod hai, to har bit ka ek aur pass saare `r` ka jawab de deta hai.

## Code likho

Input padho, `countTrios` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:three-tool-kits-cover-a-farm-j-run]]

Time complexity O(n + 2^m · m + q) hai aur extra space O(2^m) hai.

Aam galti: `c · (c − 1) · (c − 2)` nikaalte waqt `c` ko 32-bit type me rakhna, jo overflow ho jaata hai.

**Union wali shart ko akele items ki sharton me badlo, phir subsets par jodo.**
