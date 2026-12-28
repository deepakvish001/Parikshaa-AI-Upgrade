## Samasya

**Do corrected running averages se weights hilao, aur batao ki correction ke bina pehle steps kitne lambe hote.**

```text
Input               Output
1                   2.9000000
1 1 1 1             0.0200000
0.1 0.9 0.75 1e-8
3
2
```

Corrected averages 2 aur 4 hain, theek gradient aur uska square, isliye step rate 0.1 ke barabar hai. Bina correction wale 0.2 aur 1 hain, jisse 0.02 milta hai.

## Samasya samjho

- Steps 1 se gine jaate hain; 0 se ginne par pehla division zero se hota.
- `eps` root mein judta hai, root ke andar nahi.
- Lengths wahi averages leti hain, par koi division nahi.

> **Note:** Correction ke bina pehle steps chhote bhi ho sakte hain aur lambe bhi. 0.9 aur 0.999 par pehla step 0.1 / 0.0316, yaani lagbhag 3.2 guna lamba hai.

## Hal tak pahuncho

### Example 1: do baar wahi gradient

Gradients 4 aur 4 lo, `beta1` = 0.5, `beta2` = 0.75. Step 1: m = 2, v = 4; 0.5 aur 0.25 se divide karne par 4 aur 16. Step 2: m = 3, v = 7; 0.75 aur 0.4375 se divide karne par phir 4 aur 16.

**Kyun ye example?** Har gradient ek jaisa ho to sahi average pehle step se hi wahi gradient hona chahiye.

### Brute force

Har step ke har weight ko akele sambhalo. 10 million weight steps par plain Python ko kai seconds lagte hain.

### Optimal

Steps ek doosre par tike hain, isliye unka loop rehta hai. Ek step ke andar weights alag alag hain: `m` aur `v` ko arrays ki tarah badlo, `t ≤ k` tak unse length lo, phir copies ko unke hisse se divide karke hilo.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T · d) hai aur extra space O(d) hai.

Aam galti: Divide kiye hue averages ko `m` aur `v` mein rakh dena. Agla step unhe phir ghata kar phir divide karta hai, aur wo bahut bade ho jaate hain.

**Move ke liye copy ko theek karo, aur saada average aage le jao.**
