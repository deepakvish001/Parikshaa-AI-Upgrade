## Samasya

**Har span ke liye wo elephants gino jo usse pehle aur baad aaye par beech me nahi.**

```text
Input         Output
6 3           0
1 2 3 3 2 1   2
1 6           1
3 4
5 5
```

Din 3 se 4 ke liye elephant 1 din 1 aur 6 par aaya, aur elephant 2 din 2 aur 5 par, to dono gine jaate hain. Elephant 3 sirf andar aaya.

## Samasya samjho

- Teeno shartein ek hi elephant ke liye sach honi chahiye.
- Sirf visits ka kram maayne rakhta hai, elephant numbers ka size nahi.
- Jawab dene se pehle saare sawaal pata hain.

> **Note:** Sawaalon ke beech kuch nahi badalta, isliye unhe kisi bhi kram me hal kar sakte ho.

## Hal tak pahuncho

### Example 1: ek elephant jiske teen visits hain

Ek elephant din 2, 5 aur 9 par aaya. Uske lagataar pairs (2,5) aur (5,9) hain. Span 3 se 4 ko pair (2,5) gherta hai. Span 6 se 8 ko pair (5,9) gherta hai. Span 4 se 6 ko koi nahi, din 5 ke visit ki wajah se.

**Kyun ye example?** Isse dikhta hai ki gherne wala pair theek tabhi hota hai jab elephant gone and back ho, aur kabhi do nahi.

### Brute force

Har sawaal ke liye pehle, andar aur baad ke sets banao. Ye q sawaalon me se har ek ke liye saare n din padhta hai.

### Optimal

Elephant gone and back tab hai jab uske lagataar do visits, din p aur s, me p < l aur s > r ho. Har elephant ka aisa zyada se zyada ek pair hai. Sawaalon ko l se sort karo. l badhne par l se chhote har din p ke elephant ka agla visit din Fenwick tree me jodo. Jawab r se bade stored dinon ki ginti hai.

## Code likho

Input padho, `goneAndBack` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:elephants-gone-then-back-run]]

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: sirf pehla aur aakhri visit dekhna, aur bhool jaana ki wo span ke andar bhi aaya ho sakta hai.

**"Beech me gayab" ko lagataar do visits ke beech ke us ek gap me badlo jo span ko dhak le.**
