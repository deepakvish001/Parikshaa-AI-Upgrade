## Samasya

**Ek causal attention step theek karo jo ek head ke saath sahi hai aur zyada ke saath galat.**

```text
Input   Output
1       1.00000000 10.00000000
2 2 2   2.00000000 20.00000000
1 10
3 30
0 0
0 0
0 0
0 0
1 0
0 1
1 0
0 1
```

Saare scores 0 hon to har word ab tak ke words ka mean leta hai, head ke hisaab se, aur row 2 mein 2 aur 20 hona chahiye.

## Samasya samjho

- Result ki ek row ek word ki hai aur usme uske saare heads saath-saath hain.
- Word sirf khud ko aur pehle ke words ko dekhta hai.
- Ek head ho to $d$ aur $D$ barabar hain, aur jodne ko kuch nahi.

> **Note:** Dono galtiyan alag-alag hain. Ek marammat ke baad numbers badalte hain aur phir bhi galat rehte hain, isliye log achhi marammat bhi wapas kar dete hain.

## Hal tak pahuncho

### Example 1: do words, do heads, ek-ek number

Maano heads word 1 ke liye 1 aur 2 dete hain, aur word 2 ke liye 5 aur 6. Array mein pehle head 0 hai: 1, 5, phir head 1: 2, 6. Jaise pada hai waise hi rows mein kaato to (1, 5) aur (2, 6) milta hai. Chahiye tha (1, 2) aur (5, 6).

**Kyun ye example?** Values ko follow karna aasan hai, aur row 1 mein saaf word 2 ka number baitha hai.

### Brute force

Words, heads aur pehle ke words par loop chalao, aur paanch steps ek-ek number karke follow karo. Ye sahi hai aur ise axis order ki zaroorat hi nahi, par lamba hai aur plain Python mein dheema.

### Optimal

Poocho ki ek head kya chhupata hai. Pehla, wahan `D` aur `d` barabar hain, isliye scale galat wala le sakta hai: ek score $d$ products jodta hai, isliye uska root $\sqrt{d}$ hai. Doosra, size 1 ki axis ko hilane se kuch nahi badalta, isliye chhoota hua transpose nahi dikhta. Word axis ko head axis se pehle rakho, phir reshape karo. Mask aur baantna sahi the.

## Code likho

Input padho, `attend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T^2 · D + T · D^2) hai aur extra space O(T^2 · H + T · D) hai.

Aam galti: Pehli marammat ke baad ruk jaana, kyunki baad ke words ab pehle walon tak nahi pahunchte.

**Jab galti size 1 par chhupe, to wo sab likho jo size 1 par barabar ya bekaar hai.**
