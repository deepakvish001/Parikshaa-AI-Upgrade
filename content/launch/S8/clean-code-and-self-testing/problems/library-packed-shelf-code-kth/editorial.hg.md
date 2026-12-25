## Samasya

**Shelf ko likhe bina uska k-va letter batao.**

```text
Input        Output
A2(B3(C))D   C
8
```

Shelf ABCCCBCCCD hai: A, phir BCCC do baar, phir D. 8va letter doosre BCCC me aata hai, aur wo C hai.

## Samasya samjho

- Number sirf uske theek baad wale bracket ko dohraata hai.
- `k` 1 se gina jaata hai.
- `k` ant ke paar ho to jawab `-` hai.

> **Note:** Shelf par 10^18 kitabein ho sakti hain, to use kabhi banana nahi. Sirf lengths rakhte hain.

## Hal tak pahuncho

### Example 1: ek bracket aur uske baad ek letter

3(AB)C aur k = 4 lo. Bracket ki ek copy 2 kitabon ki hai aur kul 6. Offset 3 iske andar hai, aur 3 % 2 = 1, to AB ka doosra letter: B.

**Kyun ye example?** Remainder ek hi step me pehle wali saari copies paar kar deta hai.

### Brute force

Poori string banao. 10^18 kitabon ke liye kisi computer me na itni memory hai na time.

### Optimal

Code ko stack ke saath ek baar padho aur har bracket ke parts, ek copy ki length aur repeat count rakho. Phir offset `k - 1` rakho. Current group me offset se pehle wale poore parts ghatao. Jis part me offset hai wo bracket ho to offset ka ek copy se modulo lo aur andar jao. Recursion nahi chahiye, to gehri nesting bhi safe hai.

## Code likho

Input padho, `kthBook` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:library-packed-shelf-code-kth-run]]

Time complexity O(n), n is the length of the code hai aur extra space O(n) hai.

Aam galti: lengths ke liye `int` lena, ya remainder se pehle `- 1` bhoolna.

**Contents nahi, sizes rakho.**
