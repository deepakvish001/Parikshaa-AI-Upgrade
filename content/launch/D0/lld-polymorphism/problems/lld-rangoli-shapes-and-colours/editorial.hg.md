## Samasya

**Har shape ko khud batane do ki point uske andar hai ya nahi, aur rangoli un jawabon ko istemal kare.**

```text
Input                 Output
6                     yellow
circle yellow 0 0 5   red
rect red -1 -1 1 1    2
colour 3 4            floor
colour 1 1
layers 1 1
colour 5 5
```

Point (3, 4) centre se 5 door hai, theek border par. (1, 1) par dono shapes haan kehte hain aur baad wala, red, dikhta hai.

## Samasya samjho

- Baaki program shape ke baare mein sirf `contains` jaanta hai.
- `Cut` do shapes rakhta hai aur khud bhi shape hai, isliye cut ke andar cut ja sakta hai.
- Rangoli rang aur layers jaanti hai, circle ke baare mein kuch nahi.

> **Note:** Shapes se bana shape isliye chalta hai kyunki poora aur hissa dono ek hi interface bolte hain.

## Hal tak pahuncho

### Example 1: gol thaali jisme chhed hai

Radius 4 ka circle lo aur usme se (-1, -1) se (1, 1) tak ka rect kaat lo. (3, 0) par circle haan kehta hai aur rect nahi, isliye wahan thaali hai. (0, 0) par dono haan kehte hain, isliye wahan chhed hai.

**Kyun ye example?** Ek hi sawaal do alag kism ko jaata hai, aur `Cut` dono jawab ek hi tarah padhta hai.

### Brute force

Kism ka ek shabd aur chaar number rakho, aur saare formula `colourAt` mein likho aur phir `layersAt` mein. Cut ke paas number hain hi nahi, sirf do aur shapes hain, isliye code ko cases ki doosri list ke saath khud ko call karna padta hai.

### Optimal

Har formula ek baar likho, us class mein jiske paas uske number hain. `Cut.contains` do calls wali ek line hai. `Rangoli` rang aur shape ki jodiyan judne ke kram mein rakhti hai: rang ke liye peeche se, layers ke liye sab. Program ka `Diamond` dono jagah turant baith jaata hai.

```text
            «interface»
              Shape <------------- Rangoli
          contains(x, y)   0..*    add(colour, shape)
         ^   ^    ^    ^           colourAt(x, y)
         |   |    |    |           layersAt(x, y)
    Circle Rect   |  Diamond (the program's)
                 Cut
        outer, inner: two Shapes of any kind
```

## Code likho

Ek `Rangoli` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: `Cut` ke andar `Circle` aur `Rect` ko jaanchna. Tab pata kismon ki list do jagah hai, aur diamond kabhi kat ta nahi.

**Poore ko wahi interface do jo hisson ka hai, phir unhe jitna chaho jod lo.**
