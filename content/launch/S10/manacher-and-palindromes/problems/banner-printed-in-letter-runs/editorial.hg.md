## Samasya

**Runs me diye banner ke mirror pieces gino aur sabse lamba piece dhoondo.**

```text
Input   Output
4       13 5
c 1
a 2
b 1
a 3
```

`caabaaa` me akele runs ke andar 11 pieces hain. `b` ke aaspaas `aba` aur `aabaa` 2 aur jodte hain, total 13, aur 5 wala `aabaa` sabse lamba hai.

## Samasya samjho

- Banner 2 billion letters lamba ho sakta hai, to memory me chhap nahi sakta.
- Runs zyada se zyada 100000 hain.
- Saath wale runs ke letters alag hain.

> **Note:** Ginti karib 2·10^18 tak ja sakti hai, to 64-bit integer chahiye.

## Hal tak pahuncho

### Example 1: runs ka mirror

Runs `x 2`, `y 1`, `x 5` lo. Runs ke andar 3 + 1 + 15 = 19 pieces hain. `y` ke aaspaas dono `x` runs ki length alag hai, to koi poori parat nahi milti. min(2, 5) = 2 letters ki adhoori parat fit hoti hai, 2 aur pieces, sabse lamba 5 letters ka.

**Kyun ye example?** Alag length wale padosi dikhate hain ki aakhri parat chhote run jitni hi gehri hoti hai.

### Brute force

Banner chhapo aur har block test karo. 2 billion letters ke liye ye namumkin hai.

### Optimal

`a` length ke run ke andar `a(a+1)/2` pieces hain. Run se bahar jaane wale piece me run ke dono borders par letters badalte hain, to wo borders ek doosre ka mirror hone chahiye: uska beech run ka beech hai. Wahan se poore runs letter aur length dono me milne chahiye, yaani pairs ka palindrome; mirror trick aise saare radii O(m) me deta hai. `r` mile pairs ke baad agle do runs ka letter same ho to unki lengths ka `min` abhi bhi fit hota hai. Har side ka har extra letter ek piece hai, to ginti me `extra` jodo, aur wahan sabse lamba `a + 2·extra` hai.

## Code likho

Input padho, `bannerMirrors` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:banner-printed-in-letter-runs-run]]

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: aakhri adhoori parat bhool jaana, ya runs ko sirf letter se milana.

**Runs me sirf run ka beech hi run ke bahar tak pahunch sakta hai.**
