## Samasya

**Har wo length dhoondo jo zyada se zyada ek letter badalne par record ka period ban jaaye.**

```text
Input       Output
abcabdabc   3 3
```

p = 3 ke liye kharab positions 2 aur 5 hain. Unka faasla 3 hai, aur `s[2]`, `s[8]` ke barabar hai, to `s[5]` badalne se dono theek ho jaati hain. Lengths 6 aur 8 bhi chalti hain, to jawab `3 3` hai.

## Samasya samjho

- Position `i`, `p` ke liye kharab hai jab `s[i] ≠ s[i + p]`.
- Letter `x` badalne se sirf positions `x - p` aur `x` par asar padta hai.
- `p = n - 1` hamesha possible hai.

> **Note:** Akeli kharab position apne aap theek nahi hoti, kyunki badle letter ka ek doosra padosi bhi hai.

## Hal tak pahuncho

### Example 1: chain ke andar ek galat letter

`aaaabaaaa` aur `p = 1` lo. Kharab positions 3 aur 4 hain. Faasla 1 hai aur `s[3]`, `s[5]` ke barabar hai, to `s[4]` badalna chalta hai. Ab `abababababaa` aur `p = 2` lo. Akeli kharab position 9 hai, aur `9 + 4 ≥ 12`, to aakhri letter `b` kar sakte hain.

**Kyun ye example?** Ek case me do kharab positions hain, doosre me aakhir ke paas ek.

### Brute force

Har `p` ke liye positions ko remainder se group karo aur sabse common letter se alag letters gino. Ye karib 4·10^10 steps hain.

### Optimal

`p` ki pehli kharab position, `s` aur `p` se shift kiye `s` ke common prefix ki length hai, jo Z-array deta hai. Aakhri wali ulti string ke Z-array se aati hai. Koi na ho to `p` chalta hai. Ek `i` par ho to `i < p` hone par `s[i]` badalna safe hai, aur `i + 2p ≥ n` hone par `s[i + p]`. Do ya zyada hon to pehli aur aakhri ka faasla theek `p` hona chahiye, saanjha letter theek ho sakna chahiye, aur hash dikhata hai ki beech me kuch kharab nahi.

## Code likho

Input padho, `routines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cow-routine-one-misread-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Sirf kharab positions ginna aur ek ya do ko kahin bhi accept kar lena.

**Jab ek badlav allowed ho, to pucho ki wo akela letter kin shartein me aata hai.**
