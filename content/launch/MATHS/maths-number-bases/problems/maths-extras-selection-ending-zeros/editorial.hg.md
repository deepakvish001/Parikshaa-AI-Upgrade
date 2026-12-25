## Samasya

**Base b me likhe C(n, r) ke end me zeros ki ginti nikalo.**

```text
Input     Output
2         1
10 3 10   2
36 1 6
```

120 = 8 · 3 · 5 me 10 ek baar aata hai, to ek zero. 36 = 6 · 6 me 6 do baar, to do zeros.

## Samasya samjho

- End ka ek zero matlab ek aur `b` factor.
- `n` 10^15 tak hai, isliye `C(n, r)` khud kabhi nahi ban sakta.
- `b` itna chhota hai ki trial division se primes me toot jaata hai.

> **Note:** Base composite ho sakta hai, aur usme ek prime ek se zyada baar aa sakta hai.

## Hal tak pahuncho

### Example 1: square factor wala base

C(8, 2) = 28 aur b = 4 = 2^2 lo. 2 ki power L(8) - L(2) - L(6) = 7 - 1 - 4 = 2 hai. 2 se divide karo: ek zero. Sach me 28 base 4 me 130 hai.

**Kyun ye example?** Exponent se divide karna bhool gaye to yahan do zeros aate.

### Brute force

C(n, r) ko bade number ki tarah banao aur baar-baar b se divide karo. n 10^15 ke paas ho to number ke digits kisi bhi memory se zyada hain.

### Optimal

Zeros ki ginti sabse bada z hai jiske liye b^z, C(n, r) ko divide kare. b agar p^a ka product hai, to har prime p ke liye a·z, C(n, r) me p ki power e se zyada nahi ho sakta. To z, e/a ka minimum hai. x! me p ki power x/p + x/p^2 + ... hai, kyunki p ka har multiple ek factor deta hai, p^2 ka har multiple ek aur, aur aage. Division me powers ghatti hain, isliye e = L(n) - L(r) - L(n-r). b ko uske square root tak trial division se todo.

## Code likho

Input padho, `endingZeros` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-extras-selection-ending-run]]

Time complexity O(t · (sqrt(b) + log b · log n)) hai aur extra space O(1) hai.

Aam galti: b ka sirf sabse bada prime lena. Factorial me wo aksar limit hota hai, par C(n, r) me carries kisi bhi prime ko limit bana sakti hain.

**Base b me trailing zeros prime dar prime tay hote hain, aur sabse kam wala prime power jeetta hai.**
