## Samasya

**Wazan 1 se n ko aise lagao ki koi crate apne pehle wale aur baad wale kisi jode ka average na ho.**

```text
Input   Output
1       1 3 2 4
4
```

`1 3 2 4` me har beech wale crate ko dekho. `3` ke liye `2` aur `4` jaise jode ko ulti taraf hona padta, par dono uske baad hain. `2` ke liye `1` aur `3` chahiye, dono uske pehle hain.

## Samasya samjho

- Kharab jode ke dono crate beech wale se door bhi ho sakte hain, sirf paas wale nahi.
- Koi bhi fair line maani jaati hai, isliye sabse chhota ya pehla jawab dhoondhna nahi hai.
- 1 se n tak har wazan ek baar lagta hai.

> **Note:** Jo line sirf mili-juli dikhti hai wo aksar fair nahi hoti. Aisa rule chahiye jiski wajah ho.

## Hal tak pahuncho

### Example 1: n = 6 ke liye odd aur even

Odd wazan `1, 3, 5` hain; ye `x = 1, 2, 3` ke liye `2x-1` hain, aur fair line `1 3 2` se `1 5 3` milta hai. Even wazan usi line ke `2x` hain: `2 6 4`. Dono milakar: `1 5 3 2 6 4`.

**Kyun ye example?** Chhe do ki power nahi hai, isliye ye example dikhata hai ki teen size ke dono halves par bhi wahi rule chalta hai.

### Brute force

Ek-ek wazan lagao aur beech me average bane to peeche jao. Har naye crate ke liye saare purane crate check hote hain, isliye `n = 100000` par bina peeche gaye bhi arabon steps lagte hain.

### Optimal

Kharab triple me `row[i] + row[j]` even hota hai, yaani dono kinare ya to odd hain ya even. Saare odd pehle hon to ek odd aur ek even kinara kabhi dikkat nahi banta. Ek group ke andar fair line `x → 2x-1` ya `x → 2x` ke baad bhi fair rehti hai. Fair line se values hatane par bhi wo fair rehti hai. To `1` se shuru karo aur size `n` hone tak double karo.

## Code likho

Input padho, `arrange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mango-crates-no-middle-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Odd-even me ek hi baar baant kar ruk jaana, ya sirf ek half par recursion lagana.

**Jab average se bachna ho, to parity se baanto aur har half ko usi tareeke se solve karo.**
