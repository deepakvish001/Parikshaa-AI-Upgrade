## Samasya

**Jo members abhi s ke dost nahi hain, unme s ke saath sabse zyada common doston wala batao.**

```text
Input   Output
5 5 1   4 2
1 2
1 3
2 4
3 4
3 5
```

Member 1 ke dost 2 aur 3 hain. Dono member 4 ko jaante hain, to 4 ke do common dost hain. Member 5 ko sirf 3 jaanta hai.

## Samasya samjho

- Pairs dono taraf ke hain, isliye har pair dono friend lists me jaata hai.
- Jiska koi common dost nahi, use kabhi suggest nahi karte.
- `s` aur `s` ke doston ko kabhi suggest nahi karte.

> **Note:** Jawab hamesha `s` se do step door wala koi hota hai. Usse door wale members ka `s` ke saath koi common dost nahi hota.

## Hal tak pahuncho

### Example 1: ek common dost aur ek tie

s = 1 lo jiske dost 2 aur 3 hain. Dost 2, 5 ko bhi jaanta hai, aur dost 3, 4 ko. 4 aur 5 dono ek baar milte hain. Chhota number jeetta hai, to jawab 4 hai, 1 common dost ke saath.

**Kyun ye example?** Isse tie ka niyam dikhta hai, aur ye bhi ki lists par chalte hue s khud bhi milta hai, jise hatana zaroori hai.

### Brute force

Har member ke doston ka set s ke set se milaao. 100000 members ke liye sets banana aur milaana bahut bekaar kaam karta hai, zyada tar un members par jinka kuch common nahi.

### Optimal

`s` ki taraf se socho. Har common dost `s` ka koi dost `f` hai. To har aise `f` ki list par chalo aur usme aaye har naam ka counter ek badhao. Phir `s` aur `s` ke doston ke counter zero karo. Aakhir me members 1 se n tak dekho aur sabse bada counter rakho, use tabhi badlo jab naya counter strictly bada ho.

## Code likho

Input padho, `suggestFriend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cinema-friend-suggestion-most-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: seedhe doston ko hatana bhoolna, jinka counter aksar sabse bada hota hai.

**Do step ke raste ginne ke liye neighbours ke neighbours par chalo aur har baar ek jodo.**
