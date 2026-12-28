## Samasya

**Aise loss ka mean nikaalo jo zero ke paas bowl aur door jaakar line hai, aur har guess ke liye uska slope bhi.**

```text
Input       Output
1           1.53125000
4           0.12500000 -0.25000000 0.50000000 0.25000000
2.5 1 7 4
2 3 4 3
1 1 2 1
```

Miss -2 apni limit 1 ke paar hai, isliye uski cost 1 guna (2 - 0.5) = 1.5 hai aur wo slope -1 se kheenchta hai. Miss 3 ki limit 2 hai aur cost 4. Chaaron costs milkar 6.125 hain, aur uska chautha hissa 1.53125 hai.

## Samasya samjho

- Har item ko uski apni limit se compare karte hain.
- Dono rules limit par same height aur same slope ke saath milte hain, isliye na koi jump hai na koi kona.
- Return hone wala slope mean ka hai, ek item ki cost ka nahi.

> **Note:** Limit batati hai ki kitne miss ke baad tum item par bharosa kam kar dete ho. Chhoti limit loss ko lagbhag plain miss bana deti hai, badi limit use aadha square hi rakhti hai.

## Hal tak pahuncho

### Example 1: ek achhi aur ek ajeeb race

Misses 1 aur 20, dono ki limit 3. Pehle ki cost 0.5 hai. Doosre ki cost 3 guna (20 - 1.5) = 55.5 hai, jabki uska aadha square 200 hota. Mean 28 hai, aur slopes 1 / 2 = 0.5 aur 3 / 2 = 1.5 hain.

**Kyun ye example?** Ajeeb race achhi race se sirf teen guna zor se kheenchti hai, bees guna nahi.

### Brute force

Teen branches wala loop, curve ke har hisse ke liye ek. Ye sahi hai, lekin har item ke liye Python code chalata hai.

### Optimal

Poore array ke liye bowl aur line dono nikaalo, aur mask ko sahi wali rakhne do. Slope ke liye mask nahi chahiye: limit ke andar wo miss hai, baahar plus ya minus limit, yaani do deewaron ke beech roka hua miss. `n` se divide karo, kyunki har cost ek mean ka hissa hai.

## Code likho

Input padho, `bending_bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Door wale slope ko miss ka sign likh dena. Jis test mein limit 1 ho wahan ye chalta hai, aur limit badalte hi fail ho jaata hai.

**Chhote misses apne size se kheenchte hain, bade misses apni limit se.**
