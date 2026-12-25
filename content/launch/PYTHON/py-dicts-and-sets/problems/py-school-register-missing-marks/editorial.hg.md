## Samasya

**Naam ke marks kaise batayein, aur entry na ho to -1 kaise dein?**

```text
Input     Output
2 3       7
asha 42   -1
om 7      42
om        2
ravi
asha
```

`om` aur `asha` ki entry hai, isliye unke marks 7 aur 42 print hote hain. `ravi` register mein nahi hai, isliye -1 aata hai, aur register mein 2 naam hi rehte hain.

## Samasya samjho

- Naam ka na hona yahan normal baat hai, error nahi.
- 0 marks aur entry ka na hona do alag baatein hain.

> **Note:** aakhri line pakad leti hai agar function ne galti se koi naam add kiya.

## Hal tak pahuncho

### Example 1: ek zero aur ek anjaan naam

`register = {"uma": 0}` lo. `uma` ke liye key maujood hai, to `get` uski value 0 deta hai. `lata` ke liye key nahi hai, to `get` doosra argument, -1, deta hai. Dono calls ke baad bhi dictionary `{"uma": 0}` hi hai.

**Kyun ye example?** in do sawaalon ke jawab `or -1` jaisa laparwah tareeka aapas mein mila deta hai.

### Brute force

`for` se saari entries par chalo aur har naam milao. Jawab sahi aata hai, par har sawaal par poora register padhna padta hai, yaani dictionary ki asli taakat bekaar gayi.

### Optimal

Dictionary key tak seedha pahunchti hai. `register[name]` likhne par key na ho to program `KeyError` se ruk jaata hai. `register.get(name, -1)` key ho to value deta hai, warna `-1`, aur dictionary ko kabhi nahi badalta.

## Code likho

Input padho, `marks_of` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `register.get(name) or -1` likhna, jisse asli 0 marks -1 ban jaate hain.

**Key shayad na ho to default ke saath `get` use karo.**
