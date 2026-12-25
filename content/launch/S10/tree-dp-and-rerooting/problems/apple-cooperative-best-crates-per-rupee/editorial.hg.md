## Samasya

**Saare connected gaon groups me sabse zyada crates per rupaya nikaalo.**

```text
Input    Output
3 3      3 1
10 8 1
1 1 5
1 1
1 1
```

Gaon 1 me gaon 2 jodne par 2 rupaye me 8 crate aur milte hain, jo ab tak ke rate se accha hai. Gaon 3, 6 rupaye me 1 crate deta hai, to wo bahar rehta hai.

## Samasya samjho

- Cooperative tree ka ek connected hissa hai.
- Uska kharcha uske gaon ka staff, andar ki sadkein aur ek fee hai.
- Jawab exact fraction hai, decimal nahi.

> **Note:** Fee ek hi baar lagti hai. Isiliye ek group har akele gaon se aage ja sakta hai.

## Hal tak pahuncho

### Example 1: do ameer gaon aur beech me ek khaali

Teen gaon ki line lo, crates 100, 0, 100, har kharcha 1 aur fee 100. Ek ameer gaon akela 100/101 deta hai. Teeno milkar 200/105, jabki beech wala kuch nahi laata.

**Kyun ye example?** Bina seb wala gaon bhi jodne layak ho sakta hai, kyunki wo do acche gaon ko jodta hai.

### Brute force

Saare sets aazmao aur connected wale rakho. 2^n sets hain, 50000 gaon ke liye namumkin.

### Optimal

Ek ratio `p/q` ke baare me poocho: kya koi connected set hai jisme `q·crates - p·cost > 0`? Ye sum hai, to neeche se upar solve karo. Gaon ki value `q·crates - p·staff` plus har child ka gain `value - p·road` jo 0 se upar ho. Saare gaon me best value minus `p·fee` sawaal ka jawab hai. Positive ho to uske peeche wale set ka ratio strictly bada hai, wahan jao aur dohrao. 0/1 se shuru karo. Har round me ratio badhta hai aur kuch hi rounds me best tak pahunchta hai, sab exact integers me.

## Code likho

Input padho, `bestCooperative` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apple-cooperative-best-crates-run]]

Time complexity O(n · k), k is the number of rounds, about 10 hai aur extra space O(n) hai.

Aam galti: sirf gaon 1 ki value dekhna. Best group me wo ho zaroori nahi.

**Ratio maximise karna ho to ek ratio ko simple sum se test karo, phir upar badho.**
