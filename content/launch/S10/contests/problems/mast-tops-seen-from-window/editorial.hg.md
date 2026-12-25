## Samasya

**Un masts ko gino jinka top office se dikhta hai.**

```text
Input     Output
5         4
1 1 3
2 2 2
3 3 12
-2 -2 7
0 5 3
```

Pehle sample me (1,1), (2,2) aur (3,3) ek hi direction me hain, distance 1, 2, 3 aur height 3, 2, 12. Line of sight ko har unit par 3 se zyada chahiye. Sirf beech wala mast fail hota hai.

## Samasya samjho

- Sirf office se ek hi ray wale masts ek doosre ke liye matter karte hain. Ulti side alag ray hai.
- Top tab chhupta hai jab kisi paas wale mast ki height per distance utni ya usse badi ho.
- Poore numbers kaafi hain; na square root chahiye na angle.

> **Note:** Ek ray par distance `g = gcd(|x|, |y|)` ke saath badhta hai, isliye `g` ko distance maan sakte ho.

## Hal tak pahuncho

### Example 1: masts ki ek gali

Ek ray par distance 1, 2, 5 ke masts, height 4, 9, 20. Pehla dikhta hai, ratio 4. Doosre ka ratio 4.5 hai, dikhta hai. Teesre ka ratio 4 hai, jo 4.5 se kam hai, to chhupa hai.

**Kyun ye example?** Teesra mast sabse uncha hai phir bhi chhupa hai, yaani akeli height kuch tay nahi karti.

### Brute force

Har mast ke liye baaki sab dekho ki koi usi ray par paas me line of sight tak pahunchta hai ya nahi. 30000 masts me ye 900 million checks hain.

### Optimal

Har position ko uske gcd se reduce karke ray nikaalo. Ray aur phir g se sort karo. Har ray par paas se door chalo aur best ratio `h/g` rakho. Mast tabhi dikhta hai jab uska ratio strictly bada ho. 64 bit me cross multiplication se compare karo.

## Code likho

Input padho, `visibleTops` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mast-tops-seen-from-window-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ulti directions ko mila dena, ya 32 bit me multiply karna.

**Reduced direction se group karo, cross products se ratios compare karo.**
