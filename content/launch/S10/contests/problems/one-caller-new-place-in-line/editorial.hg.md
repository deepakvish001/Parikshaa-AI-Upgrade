## Samasya

**Zyada se zyada ek caller hila kar padosi callers ki bhasha alag hone ki ginti sabse kam karo.**

```text
Input     Output
HHEHHEE   1
```

Pehli line ke blocks `HH`, `E`, `HH`, `EE` hain, to 3 switch hain. Akela `E` do `H` blocks ke beech hai aur aakhri block me ja sakta hai. Tab dono `H` blocks jud jaate hain aur sirf 1 switch bachta hai.

## Samasya samjho

- Line barabar letters ke blocks se bani string hai.
- Switches ki ginti blocks minus 1 hai.
- Kisi ko na hilana hamesha allowed hai.

> **Note:** Ek move 2 se zyada switch kabhi nahi hata sakta, kyunki ek caller nikaalne par zyada se zyada do blocks judte hain.

## Hal tak pahuncho

### Example 1: akele caller wali chhoti line

`HEEHH` lo. Blocks `H`, `EE`, `HH` hain: 2 switch. Pehla `H` apne block me akela hai. Use sabse peeche rakho to line `EEHHH` banti hai, jisme 1 switch hai.

**Kyun ye example?** Akela caller kinare par hai, isliye use nikaalne se sirf ek switch bachta hai, do nahi.

### Brute force

Har caller ko har nayi jagah rakh kar switches gino. Ye cubic kaam hai, 200000 callers ke liye bekaar.

### Optimal

Do ya zyada wale block se caller nikaalne par saare blocks bane rehte hain, to fayda nahi. Sirf theek ek caller wala block gayab ho sakta hai. Agar wo line ke andar hai, to uske dono padosi ek hi bhasha ke hain aur jud jaate hain, yani 2 bachte hain. Caller ko bina naya switch banaye apni bhasha ke doosre block ke paas rakhna hai. Aisa block tab hota hai jab 4 ya zyada blocks hon. Warna caller kinare par jaata hai aur 1 switch wapas lagta hai. Kinare ka akela block 1 bachata hai jab kam se kam 3 blocks hon. 1 ya 2 blocks par kuch nahi bachta.

## Code likho

Input padho, `fewestSwitches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-caller-new-place-in-line-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: `HEH` par 2 switch bachana. Akele `E` ke paas judne ki koi jagah nahi, to best 1 hai.

**Jab ek move allowed ho, to poochho ki kaun sa block gayab ho sakta hai aur hili hui cheez kahan utregi.**
