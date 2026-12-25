## Samasya

**Do hisson ke liye batao ki unme colours ka same set hai ya nahi, aur uska size do.**

```text
Input           Output
7 3             2
4 9 4 9 9 4 2   -1
1 2 3 6         1
1 3 5 7
6 6 1 1
```

Tiles 1 se 2 me 4 9 hain aur 3 se 6 me 4 9 9 4: dono ka set 4, 9 hai, to 2. Hissa 5 se 7 me 9 4 2 hai aur 1 se 3 me 4 9 4, to 2 gayab hai. Tiles 6 aur 1 dono 4 hain.

## Samasya samjho

- Colour ek hi baar ginta hai, chahe kitni bhi tiles par ho.
- Hisson ki lengths alag ho sakti hain.
- Jawab common set ka size hai, ya -1.

> **Note:** Tile colours ka seedha XOR do tarah se galat hai: repeats cancel hote hain, aur alag sets ka XOR same ho sakta hai.

## Hal tak pahuncho

### Example 1: repeats jinhe ignore karna hai

Colour 1 ko number 9 do, colour 2 ko 5. Hissa 1 1 2 ka hash 9 XOR 5 hona chahiye, 9 XOR 9 XOR 5 nahi. Right me sweep karte hue jab colour 1 ki doosri tile aati hai, tree position 1 se 9 hata kar position 2 par rakhta hai. Ab position 1 se suffix me 9 aur 5 ek-ek baar hain.

**Kyun ye example?** Isse dikhta hai ki colour ka number sirf uski latest position par kyun rehna chahiye.

### Brute force

Har sawaal ke liye dono sets banao aur compare karo. 28000 lambe hisson par ye karib 10^9 steps hai.

### Optimal

Har colour ko ek random 60-bit number do. Do sets barabar hain jab unke numbers ka XOR aur size barabar ho; jhootha match bahut hi mushkil hai. Colour hisse l se r me tabhi hai jab r tak uski latest position kam se kam l ho. Isliye r ko left se right sweep karo, har colour ki latest position par uska number aur count 1 Fenwick trees me rakho, aur r par khatam hone wale saare hisson ka jawab suffix query se do. Har sawaal ko do hisse chahiye.

## Code likho

Input padho, `compareStretches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:same-colour-set-two-wall-stret-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: colour number ko hi uska mark banana. 1 XOR 6, 2 XOR 5 ke barabar hai.

**Set hash ko random marks chahiye aur har element theek ek baar.**
