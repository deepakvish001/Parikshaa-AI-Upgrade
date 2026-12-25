## Samasya

**Paale ke baad bache saare patches ke crates ke squares ke sum ki expected value nikaalo.**

```text
Input    Output
2 2      499122234
3 1
2 5
100 50
0 100
```

Sirf 1 crate wala ped pakka nahi hai. Paisa 81 ya 34 hai, dono ka chance aadha hai, isliye mean `115 / 2` hai.

## Samasya samjho

- Patch zinda pedon ka group hai jo sides se jude hain.
- Patch apne sum ka square deta hai, isliye wo kis kram me bada hua, isse fark nahi padta.
- Chances guna hote hain, kyunki ped ek doosre ko nahi badalte.

> **Note:** Patch baag ke beech me bhi khatam ho sakta hai. Uska square usi waqt jodna hai.

## Hal tak pahuncho

### Example 1: do baazu aur unke beech ek ped

Ek row lo jisme crates 2, 1, 4 aur chances 100, 50, 100 hain. Pehle ped ke baad group ka x = 2 hai. Agar beech wala ped bachta hai, to x 3 ho jaata hai, aur aakhri ped use 7 banata hai: 49 rupaye. Agar wo marta hai, to 2 wala group nikal jaata hai aur 4 deta hai, aur aakhri ped 16 deta hai. Mean `69 / 2` hai.

**Kyun ye example?** Isme dono baatein dikhti hain: badhta hua group aur border chhodta hua group.

### Brute force

Zinda pedon ke saare sets try karo. 240 pedon ke `2^240` sets hain.

### Optimal

Pedon ko row by row tay karo. Sirf aakhri `c` ped aage walon ko chhoo sakte hain, isliye state ye hai ki unme se kaun zinda hai aur kaun ek group me hai. Har state ke saath `table[a][b]` rakho: group `a` aur `b` ke sums ke product ki expected value, sirf is state wale cases par. Group 0 ka matlab number 1 hai. `w` crates wala naya ped row 0 ka `w` guna apne group me jodta hai. Judne par dono groups ki rows aur columns jud jaati hain. Jab group border chhodta hai, `table[a][a]` ko jawab me jodo.

## Code likho

Input padho, `expectedIncome` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:frost-orchard-patch-square-pri-run]]

Time complexity O(r · c · S · g^2), S ≤ 161 border states, g ≤ 4 groups hai aur extra space O(S · g^2) hai.

Aam galti: sirf squares rakhna. Jab do groups judte hain, to unke product ka do guna bhi chahiye.

**Jab koi value state ke liye bahut badi ho, to uske expected products state ke saath rakho.**
