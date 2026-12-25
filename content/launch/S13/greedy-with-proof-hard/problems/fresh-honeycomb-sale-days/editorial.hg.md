## Samasya

**Tay karo ki har din kitne tukde bechne hain taaki kamaai sabse badi ho.**

```text
Input      Output
4 1        46
3 0 2 1
1 4 1 2
12 9 2 7
```

Keemat ke kram se: din 1 par 1, din 2 par 2, din 4 par 2, aur din 3 par 1 bikta hai. Kamaai 12 + 18 + 14 + 2 = 46 hai.

## Samasya samjho

- Tukda apne din aur `D` aur dino tak taaza rehta hai.
- Dukaan ki har din ki ek limit hai, farm ko wahan tak pahunchna zaroori nahi.
- Saari keematein season se pehle pata hain.

> **Note:** Kaun sa tukda kis din jaata hai ye nahi poocha gaya. Kamaai ke liye sirf ginti `s_j` maayne rakhti hai.

## Hal tak pahuncho

### Example 1: ek mehenga din aur uske baad ka din

D = 1 lo, 1 tukda din 1 par kata aur 1 din 2 par. Din 2, 9 deta hai aur din 3, 5 deta hai, dono 1 chahte hain. Agar din 2 sabse taaza tukda le to din 3 ko kuch nahi milta: 9. Block test din 2 se 3 dekhta hai: wahan 2 tukde bikte hain, aur dino 1 se 3 par 2 kate the. To dono bikri baith jaati hain: 14.

**Kyun ye example?** Tukdon ko bahut jaldi tay karna achhe plan ko bigaad deta hai.

### Brute force

Umar ke hisaab se har stock ki sabse badi kamaai yaad rakho. Stocks ki ginti phat jaati hai.

### Optimal

Hall ki condition se ginti `s` tabhi poori ho sakti hai jab har block `l..r` dino `l - D .. r` par kate tukdon se zyada na beche. Aisi gintiyan polymatroid banati hain, to greedy sahi hai: din ghatti keemat se lo aur utna becho jitna din `d` ke aas paas ke saare blocks ijaazat dein. Jagah do hisson me bant-ti hai: `r ≥ d` par sabse chhota `A[r] - S[r]`, aur `l ≤ d` par sabse chhota `S[l-1] - A[l-D-1]`. Do segment trees dono minimum dete hain aur har bikri ko update ki tarah lete hain.

## Code likho

Input padho, `bestIncome` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fresh-honeycomb-sale-days-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf din `d` par khatam hone wale blocks jaanchna; baad ka koi din pehle se in tukdon ka maalik ho sakta hai.

**Pairs nahi, ginti chuno, aur pairs ka vaada Hall ki condition par chhod do.**
