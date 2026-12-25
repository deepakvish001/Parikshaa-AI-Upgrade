## Samasya

**Dictionary order me pehla plan likho jiske lifts ki kul mehnat theek k ho.**

```text
Input   Output
2       LLUULU
3 4     -1
3 2
```

3 lakdiyan aur 4 ke liye plan do lifts se shuru hota hai jo 1 aur 2 ke hain. Ek lakdi bachi hai aur bas 1 chahiye, to aakhri lift se pehle dher khaali karte hain. Effort 2 ke liye teen lifts hi kam se kam 3 lete hain.

## Samasya samjho

- Lift ki mehnat uske baad dher ki height hai.
- Sabse kam total `n` hai, `L` aur `U` baari-baari se.
- Sabse bada total `n(n+1)/2` hai, ek uncha dher.

> **Note:** In dono ke beech ka har total ban sakta hai.

## Hal tak pahuncho

### Example 1: paanch lakdiyan aur effort 8

Height 1, phir 2 tak lift karo: mehnat 3, aur teen lakdiyon se 5 chahiye. Height 3 ka lift do lakdiyon ke liye 2 chhodta hai, jo bilkul kaafi hai. To lift karo, phir dher khaali karke do baar akele lift karo.

**Kyun ye example?** Teesra lift bina kisi gunjaish ke allowed hai, isse exact test dikhta hai.

### Brute force

Saare plans dictionary order me try karo. Plans ki ginti `4^n` jaisi badhti hai, to sirf bahut chhota `n` chalega.

### Optimal

Agar `k < n` ya `k > n(n+1)/2` to `-1` print karo. Warna dher ki height `h`, bina uthai lakdiyan `r`, aur baaki mehnat rakho. `h + 1` tak lift safe hai agar `h + 1 + (r - 1)` us baaki se zyada nahi, kyunki har agli lakdi kam se kam 1 leti hai. Safe na ho to `U` likho. Aakhri lift ke baad dher khaali karo.

## Code likho

Input padho, `planPile` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:elephant-log-pile-exact-effort-run]]

Time complexity O(n) for each camp hai aur extra space O(n) hai.

Aam galti: jab tak ye ek lift fit ho tab tak uthate jaana, aur baad me pata chalna ki baaki lakdiyon ke liye kuch bacha hi nahi.

**Order me pehli string ke liye chhota letter tab lo jab baaki hissa ab bhi kaam poora kar sake.**
