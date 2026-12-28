## Samasya

**Us chhote network ka backward pass theek karo jiske rounds hidden numbers mein jodte hain aur ek hi matrix use karte hain.**

```text
Input           Output
1               1.00000000 0.64420638
1 1 1 1 1 0.1   0.20000000
1 1             0.00000000
0               1.00000000
0
1
```

B = 0 par A se guess tak sirf seedha raasta hai, aur uska slope -2 hai. Mila hua program ye raasta kho deta hai, isliye A 0 par rehta hai.

## Samasya samjho

- Case ki pehli line mein losses hain, isliye dheema seekhna wahin dikhta hai.
- Ek round mein `H[i]` ke do uses hain, aur `B` ka har round mein ek use hai.

> **Note:** Kuch crash nahi hota, kyunki har adhoore slope ka shape sahi hai. Ye sirf numeric check se dikhta hai.

## Hal tak pahuncho

### Example 1: ek number, do raaste

h = 0.5, B = 1, ek round lo, aur guess = h + tanh(h). h ko hilane par guess seedhe raaste se 1 guna hilta hai aur tanh se 1 - tanh(0.5)² = 0.786 guna: kul 1.786. Mila hua program 0.786 kehta hai.

**Kyun ye example?** Isme dono raaste ek hi line mein hain.

### Brute force

Har weight ke liye uska asar poore network mein aage le jao. Yaani har weight par ek poora pass, sabse bade size par ek step ke liye 300 passes.

### Optimal

Ek baar peeche chalo. Round i ke liye `inner` tanh ke input par slope hai. B ko **har** round se `H[i].T @ inner` milta hai, isliye inhe zero se shuru karke jodo. `H[i]` ko wo waapas milta hai jo `H[i+1]` par tha, bina badle, aur saath mein `inner @ B.T`.

## Code likho

Input padho, `gradients` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · k · (d + rounds · k)) hai aur extra space O(n · k · rounds) hai.

Aam galti: Sirf seedha raasta theek karna. Tab ek round mein saare slopes sahi hote hain, aur B ke khoye hisse tab tak chhupe rehte hain jab tak koi do rounds na chalaye.

**Har number ke uses gino; uske slope ke utne hi hisse hain.**
