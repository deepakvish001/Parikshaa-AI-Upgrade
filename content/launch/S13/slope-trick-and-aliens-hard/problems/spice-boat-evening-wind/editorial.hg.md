## Samasya

**Har shuru ki jagah ke liye wo sabse chhota total batao jo hawa ke sabse bure khel me bhi pakka hai.**

```text
Input   Output
4 3     7
0 1 0   9
1 0 3   17
2 1 0
0 1 4
1 3 6
```

Peeche se jodne par din ek convex total dete hain. Jagah 1, 3 aur 6 par uski values 7, 9 aur 17 hain.

## Samasya samjho

- `f(x)` bache dinon ka pakka total hai jab naav `x` par ho.
- Ek din `f` ko aise badalta hai: `|x - a|` jodo, phir hawa sabse badi value leti hai, phir Shaji sabse chhoti value leta hai.
- Saare kinks integers par rehte hain.

> **Note:** Kram zaroori hai. Ek hi kadam me `m - d` wahi cheez nahi hai, kyunki hawa kinks hata deti hai aur naav chalane se wo wapas nahi aate.

## Hal tak pahuncho

### Example 1: ek ghaati aur ek dhakka

Maano `f(x) = |x|` aur `d = 1`. 0 par hawa 1 ya -1 par le jaati hai, to nayi value 1 hai. Har jagah wo `|x| + 1` hai. Har baah 1 se paas aayi, aur ab wo height 1 par milti hain.

**Kyun ye example?** Kuch joda nahi, phir bhi sabse chhoti value badhi. Hawa yahi karti hai.

### Brute force

Har jagah, har chaal aur har dhakka. 50000 dinon me naav croron jagahon par ho sakti hai, isliye ye namumkin hai.

### Optimal

Girti baah aur chadhti baah ke kinks do heaps me rakho, har ek ka ek shift. Naav chalana shifts ko `m` se door karta hai. Hawa ke liye `g(x) = max(f(x - d), f(x + d))`. Neeche se bahar ki taraf chalo aur agla neeche wala kink pop karo jab tak wo crossing ke paar ho. Aakhri do slopes crossing dete hain. Uska floor `c` lo, `g(c)` aur `g(c + 1)` nikaalo, aur wahan kinks daalo. Har hawa zyada se zyada teen tukde jodti hai, isliye saare pops milkar O(n) hain.

## Code likho

Input padho, `boatCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-boat-evening-wind-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: jab baahen `c` aur `c + 1` ke beech milti hain tab ek hi kink `c` par daalna.

**Window ka minimum baahon ko phailata hai, maximum unhe paas dhakelta hai.**
