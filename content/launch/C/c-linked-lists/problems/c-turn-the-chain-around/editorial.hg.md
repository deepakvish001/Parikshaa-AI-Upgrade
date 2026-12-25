## Samasya

**Sirf `next` pointers badal kar chain ka har doosra bundle ulta kaise karein?**

```text
Input            Output
5 2              20 10 30 40 50
10 20 30 40 50   2 1 3 4 5
```

`k = 2` se paanch reels teen bundles banti hain. Bundle 1 ulta hokar 20, 10 banta hai. Bundle 2 30, 40 hi rehta hai. Bundle 3 mein ek reel hai, to use ulta karne se kuch nahi badalta.

## Samasya samjho

- Bundles aage se gine jaate hain, 1 se shuru.
- Output ki doosri line tags dikhati hai, isliye nodes khud hilne chahiye, sirf unke codes nahi.
- Chhota aakhri bundle tabhi ulta hota hai jab uska number odd ho.

> **Note:** ulte bundle ka purana pehla node uska naya aakhri node hai, isliye use aage ki chain se jodna zaroori hai.

## Hal tak pahuncho

### Example 1: ant mein chhota bundle

Codes 1 se 5 lo aur `k = 3`. Bundle 1 mein 1, 2, 3 hain aur ye ulta hota hai: head link ab 3 ko point karta hai, aur node 1 node 4 se judta hai. Link pointer node 1 ke `next` par chala jaata hai. Bundle 2 mein 4, 5 hain aur ye even hai, to pointer bas unke upar se nikalta hai. Result: 3, 2, 1, 4, 5.

**Kyun ye example?** isme dono tarah ke bundle aur unke beech ka jod dikhta hai.

### Brute force

Saare node addresses array mein daalo, array ke sahi hisse ulte karo, phir har `next` dobara set karo. Time linear hai, par chain jitna lamba extra array chahiye.

### Optimal

`struct node **link` rakho, yaani wo jagah jahan agle bundle ka pehla node likhna hai. Odd bundle mein `k` tak nodes ek ek karke ulte karo, naya pehla node `*link` mein likho, purane pehle node ko bachi chain se jodo, aur `link` ko us node ke `next` par le jao. Even bundle mein `link` ko `k` baar aage badhao. `*link` ke `NULL` hone par ruko. Har node ek hi baar dekha jaata hai.

## Code likho

Input padho, `turn_blocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: bundle ulta karke uske naye aakhri node ko baaki se jodna bhool jaana, jisse poori tail kho jaati hai.

**Kuch bhi ulta karne se pehle pata hona chahiye ki kaunsa link result ko point karega.**
