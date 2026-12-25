## Samasya

**Wo blocks gino jinki mirrored jodiyan zyada se zyada ek baar alag hon.**

```text
Input   Output
abcab   14
```

`abcab` me sirf paanchon letters wale block me do alag jodiyan hain, isliye answer 15 - 1 hai.

## Samasya samjho

- Jodiyan position se banti hain, to mismatch ek jodi hai, ek letter nahi.
- Odd block ka beech wala letter free hai.
- Answer karib 5 billion tak ja sakta hai.

> **Note:** Ek centre ke sahi blocks bas pehle kuch sizes hain, beech me koi gap nahi.

## Hal tak pahuncho

### Example 1: ek akela alag letter

`abcxa` me `c` wale centre par radius wala kadam akela `c` deta hai. Jodi `b`-`x` alag hai, use paar karte hain, `bcx` milta hai. Phir `a`, `a` ke barabar hai, `abcxa` milta hai. To ye centre 3 jodta hai.

**Kyun ye example?** Isse ek kharab jodi ke dono taraf ke do matching hisse dikhte hain.

### Brute force

Har centre se doosri kharab jodi tak jodi-jodi badho; ek letter wale roll par arbon steps lagte hain.

### Optimal

Pehla hissa centre ka sabse lamba palindrome hai, jo mirrored radius dobara use karke saare centres ke liye saath milta hai. Phir ek jodi alag hai; dono letters hon to use paar karo. Doosra hissa daayin taraf ke letters ko baayin taraf ke ulte padhe letters se milata hai. Ye `s` ke ek hisse aur ulti `s` ke ek hisse ka longest common prefix hai, to uski length string hashes ke saath binary search karo. Centre apne palindromes, kharab jodi ke liye ek, aur ye length jodta hai.

## Code likho

Input padho, `almostLucky` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:almost-mirror-blocks-on-lotter-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: doosri tulna se pehle dono taraf ko kharab jodi ke paar le jaana bhool jaana.

**Ek galti allowed matlab do exact hisse.**
