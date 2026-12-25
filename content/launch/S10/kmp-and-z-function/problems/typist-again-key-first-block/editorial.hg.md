## Samasya

**Sabse kam typing time batao jab pehle `L` letters ko button se repeat kiya ja sakta hai.**

```text
Input      Output
8 1        6 2
abababac
```

Line `ab` se teen baar shuru hoti hai. `ab` type karke do baar dabane se har baar 2 letters bachte hain aur 1 second lagta hai, to 8 seconds 6 ban jaate hain.

## Samasya samjho

- Button se wahi copies ban sakti hain jo bilkul shuru se ek ke baad ek lagi hain.
- Ek press `L - c` seconds bachata hai, to fayda tabhi hai jab `L`, `c` se bada ho.
- `L = 0` ka matlab sab type karna, jisme `n` seconds lagte hain.

> **Note:** Sabse chhota repeat hone wala block hamesha best nahi hota. Dugne lambe block ko aadhe press chahiye.

## Hal tak pahuncho

### Example 1: ek block aur uska dugna

`ababababab` lo aur `c = 2`. `L = 2` par har press kuch nahi bachata. `L = 4` par ek extra copy hai jo 2 seconds bachati hai. To 8 seconds, `L = 4` ke saath.

**Kyun ye example?** Yahan sabse chhota block bekaar hai, jabki usse bana lamba block kaam aata hai.

### Brute force

Har `L` ke liye har position ke letter ko `L` jagah pehle wale letter se milao jab tak farak na aaye. Ek hi letter wali 300000 ki line par ye karib 45 billion comparisons hain.

### Optimal

Z-array `z[L]` deta hai, yaani `L` se shuru text line ki shuruaat se kitni length tak milta hai. Itne match ka matlab `z[L] // L` extra copies, ek ke baad ek. To is `L` ki bachat `(L - c)` guna wo ginti hai. `L` ko 1 se aage sab try karo aur naya tabhi rakho jab bachat strictly badi ho. Isse tie ka niyam aur "kuch fayda nahi" wala case bhi sambhal jaata hai.

## Code likho

Input padho, `fewestPresses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:typist-again-key-first-block-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: repeat hote prefix ka sirf sabse chhota period try karna. Button mehenga ho to uska multiple zyada bacha sakta hai.

**Ek Z value batati hai ki prefix shuruaat me kitni baar repeat hota hai.**
