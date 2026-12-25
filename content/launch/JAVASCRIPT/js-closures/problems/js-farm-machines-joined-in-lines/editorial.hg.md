## Samasya

**Kaunse do functions kai one-number functions ko ek mein jodte hain, dono mumkin orders mein?**

```text
Input           Output
3 2             18 27
add 5           8
mul 3
div 2
P 2 0 1 2 1 4
C 2 0 1 1 1
```

Wahi do machines input 1 par pipe mein 18 aur composed line mein 8 deti hain, kyunki kaam ka order alag hai.

## Samasya samjho

- Tumhara function sirf line banata hai; numbers baad mein aate hain, shayad kai baar.
- Bani hui line ek aam function hai, isliye bina extra code ke doosri line ka hissa ban sakti hai.

> **Note:** khaali list par number waisa hi wapas aana chahiye.

## Hal tak pahuncho

### Example 1: line ke andar line

A = `add 2` aur B = `mul 10` lo. `pipe(A, B)` 3 ko 50 banata hai. `compose(A, B)` 3 ko 32 banata hai. Ab pehli line aur phir A ka `pipe` 3 ko 52 banata hai: bahar wali line ko farak nahi padta ki uska pehla hissa khud ek line hai.

**Kyun ye example?** har hisse ka shape ek hi hai, ek number andar aur ek number bahar.

### Brute force

Har line ke machine numbers ki list rakho aur calling code mein uspar loop chalao, andar ki lines khud kholo. Chal jaata hai, par har caller ko pata hona chahiye ki line kaise bani.

### Optimal

`pipe` lautata hai `(x) => fns.reduce((value, f) => f(value), x)`. Rest parameter `fns` ek array hai jise arrow function apne closure mein rakhta hai. `compose` wahi hai `reduceRight` ke saath, jo array badle bina ant se chalta hai. Start value `x` khaali case ko bina `if` ke sahi kar deti hai.

## Code likho

Input padho, `pipe` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * t * L) for lines of L machines hai aur extra space O(q * k) hai.

Aam galti: lautaye function ke andar `fns.reverse()` likhna; ye rakhe hue array ko badal deta hai, to doosra use ulte order mein chalta hai.

**Functions ek baar jodo, list mat badlo, aur result jitni baar chaho use karo.**
