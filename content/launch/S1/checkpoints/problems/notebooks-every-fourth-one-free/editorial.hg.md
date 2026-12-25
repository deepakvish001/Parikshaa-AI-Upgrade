## Samasya

**Bill nikalo jab har chauthi copy free ho.**

```text
Input   Output
10 20   160
```

10 copies se 4 ke 2 poore group bante hain aur 2 bachti hain. To 2 free hain aur 8 ka paisa lagta hai. 8 gunaa 20 hai 160.

## Samasya samjho

- `n` copies ki ginti hai aur `p` ek copy ka daam.
- Free copy sirf 4 ke poore group par milti hai.
- 4 se kam copies par koi chhoot nahi.

> **Note:** Bachi hui copies ka paisa phir bhi lagta hai. Unhe chhodna mat.

## Hal tak pahuncho

### Example 1: ek class ka order

14 copies lo, har ek 5 rupaye. 14 ko 4 se divide karo to 3 milta hai aur 2 bachti hain. To 3 copies free aur 11 paid hain. 11 gunaa 5 hai 55 rupaye.

**Kyun ye example?** Isme poore group bhi hain aur remainder bhi, to niyam ke dono hisse lagte hain.

### Brute force

Copies ek-ek karke gino aur har chauthi ka daam chhod do. Bill sahi aata hai, par jo ek division bata deta hai uske liye loop lagta hai.

### Optimal

Free copies `n // 4` hain, yaani n ko 4 se divide karne ka poora hissa. Paid copies `n` me se ye ghata kar milti hain. Bill ke liye `p` se guna karo. Sabse bada bill 375000 hai, to aam integer kaafi hai.

## Code likho

Input padho, `notebookBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:notebooks-every-fourth-one-fre-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: poore groups ko 3 se guna karke bachi copies bhool jaana.

**Integer division poore groups ginta hai.**
