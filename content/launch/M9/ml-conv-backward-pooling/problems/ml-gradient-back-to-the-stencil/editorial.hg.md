## Samasya

**Layer ke outputs ke gradient se uske kernel, bias aur input ke gradients nikaalo.**

```text
Input       Output
1           8.000 -1.000
1 1 3 4     30.000 5.000
1 2 2 2 0   9.000
1 0 2 1     10.000 20.000 -1.000 -2.000
3 1 0 5     30.000 40.000 -3.000 -4.000
9 9 9 9     0.000 0.000 0.000 0.000
1 2
3 4
10 -1
```

Kernel ka upar baayein number do jagah pixels 1 aur 2 se mila, 10 aur -1 ke saath, isse 8 banta hai. Aakhri row kabhi nahi padhi gayi, isliye use 0 milta hai.

## Samasya samjho

- `dw` saari jagahon aur pictures par judta hai.
- `db` har output channel ke liye `g` ka seedha sum hai.
- `dx` ka shape `x` jaisa hai, wahan bhi jahan kuch nahi padha gaya.

> **Note:** Kernel aur pixels ke gradients mein bias ka koi hissa nahi hai. Wo sirf har output ko khiskata hai, aur uska apna factor 1 hai.

## Hal tak pahuncho

### Example 1: chaar pixels ki patti

Patti 1, 2, 3, 4 hai, kernel 5, 6 hai, kadam 2 hai aur g 1 aur 10 hai. Kernel ke pehle number ne 1 aur 3 padhe: 1 + 30 = 31. Doosre ne 2 aur 4 padhe: 2 + 40 = 42. Pixels ko 5, 6, 50, 60 milta hai, aur bias ko 11.

**Kyun ye example?** Yahan koi pixel do baar nahi padha jaata, isliye har term akela dikhta hai.

### Brute force

Saare outputs aur unke saare products par jao. 78,000 outputs aur har ek ke 676 products par ye 50 million se zyada steps hain, plain Python mein bahut dheema.

### Optimal

y ke andar ka product w · x, w ko g · x aur x ko g · w bhejta hai. Kernel ki ek jagah ke padhe pixels `g` ke size ka grid banate hain, jo us jagah se shuru hota hai aur `s` se chalta hai. Isliye ek array product us jagah ka `dw` deta hai, aur doosra wo jo pixels ke usi grid mein jodna hai. Loop sirf kernel ki jagahon par chalta hai. Na padhi rows chhui hi nahi jaati aur 0 rehti hain. Ant mein padding kaat do.

## Code likho

Input padho, `stencil_gradients` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N · O · Ho · Wo · C · kh · kw) hai aur extra space O(N · C · (H + 2p) · (W + 2p) + N · O · Ho · Wo) hai.

Aam galti: `dx` ka size `g`, kernel aur kadam se nikaalna. Aise bachi hui rows kho jaati hain, aur shape `x` se nahi milta.

**Number ka har istemal uske gradient mein ek term jodta hai, aur jo number kabhi kaam nahi aata use 0 milta hai.**
