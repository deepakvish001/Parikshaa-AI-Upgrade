## Samasya

**Har weight ko uske apne pehle ke steps aur gradients se bane step se hilao, aur naapo ki wo kitna chala.**

```text
Input      Output
1          11.0000000
1 1 1      1.0000000
0 1 1e-6
10
-1000
```

Pehle koi step nahi hua, isliye fraction ke upar `a` ka root hai, yaani 1. Neeche gradient ka size hai, 1000. Gradient kat jaata hai aur move 1 hai.

## Samasya samjho

- `a` steps ke squares ka saathi hai, `b` gradients ke squares ka.
- Move gradient ke ulta jaata hai; doori mein uska size bina sign ke judta hai.
- Zero gradient wala weight nahi hilta, par dono averages phir bhi ghatte hain.

> **Note:** Chalna `a` hi shuru karata hai. `a` = 0 hota to pehla move 0 hota, aur baad ke saare bhi.

## Hal tak pahuncho

### Example 1: wahi raasta do units mein

`rho` = 0, `a` = 4, `b` = 0.01, gradient 5 lo. Move -2 · 5 / sqrt(25.01) = -1.9996 metre hai. Aadhe metre mein gradient 2.5, `a` = 16 aur `b` = 0.0025 hai: move -4 · 2.5 / sqrt(6.2525) = -3.9992 aadhe metre, yaani wahi jagah.

**Kyun ye example?** Isse dikhta hai ki weight kis unit mein likha hai, rule ko isse farq nahi padta.

### Brute force

Har weight ko akele saare steps se guzaro. Plain Python mein 40 million weight steps ko kai seconds lagte hain.

### Optimal

Step ke andar ka kram hi sab kuch hai. Pehle `E`, kyunki move ko usmein ye gradient chahiye. Phir move, purane `D` ke saath. Phir `D`, kyunki use naya move chahiye. Har line poore arrays par chalti hai, isliye loop sirf steps par hai.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · d) hai aur extra space O(d) hai.

Aam galti: Purane `E` se move nikalna. Step 1 mein wo 0 hai, aur chhote se `b` ke upar bada gradient bahut badi chhalaang deta hai.

**Kisi value ko zaroorat se theek pehle badlo, aur uske hisse banne se pehle kabhi nahi.**
