## Samasya

**Chaahi hui maatraon ko jitna kam ho sake badlo, taaki wo limits mein hon, diya barabar liya ho, aur taraazu par zyada bojh na ho.**

```text
Input         Output
2             4.500000000 2.500000000 2.000000000
3 100         3.000000000 2.000000000 1.000000000
5 1 10 1
2 1 10 -1
1 0.5 10 -1
3 6
5 1 10 1
2 1 10 -1
1 0.5 10 -1
```

Case 1 mein 0.5 ka ek zor balance bana deta hai. Weight 0.5 wala lene wala weight 1 wale se do guna khisakta hai.

## Samasya samjho

- Ichchha limits ke bahar ho sakti hai; maatra nahi.
- Weights ginte hain: jise kam bura lagta hai wo zyada badalta hai.
- Taraazu diya aur liya dono ginta hai, isliye har taraf ko zyada se zyada $B / 2$ milta hai.

> **Note:** Sabse achhe jawab par do parivaaron ke beech koi chhota len-den fayda nahi deta. Isliye jo parivaar limit par nahi hain, wo sab ek hi zor $c_i (v_i - a_i) \cdot y_i = u$ mehsoos karte hain.

## Hal tak pahuncho

### Example 1: do dene wale, ek lene wala, aur chhota taraazu

Dene ki ichchha 4 aur 2, lene ki 6, saare weights 1, limits 10, $B$ 8 hai. Balance pehle se hai: 6 = 6, par taraazu par 12 hai. Isliye har taraf ka sum 4 hona chahiye. Har dene wala 1 kam deta hai, yaani 3 aur 1, lene wala 2 kam hokar 4.

**Kyun ye example?** Dono taraf alag zor chahiye, 1 aur 2, isliye sabke liye ek zor se kaam nahi chalta.

### Brute force

Dono zor ko aadha karte karte dhoondho, ek ke andar doosra. Ye saare parivaaron ko 10,000 baar dekhna hai, 40,000 ke liye 400 million steps.

### Optimal

Zor $u$ ke liye $y_i a_i$ ka sum dene walon ki poori limits se shuru hota hai aur kabhi nahi badhta. Har parivaar use do baar modta hai, $u = c_i y_i v_i$ par aur $u = c_i y_i (v_i - C_i)$ par. Mod sort karo, slopes aur values jodo, aur us tukde par solve karo jo 0 ko paar karta hai. Agar total $B$ se upar hai, to limit poori lagti hai. Tab dono taraf ke sum $B / 2$ par tay hain, aur dono taraf usi function ki do alag problems hain.

## Code likho

Input padho, `settle` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Average farq se ek baar dhakka dekar baad mein box par kaatna. Har kata hua parivaar apna hissa adhoora chhodta hai, isliye balance phir galat hota hai.

**Maatra nahi, zor dhoondho.**
