## Samasya

**Saari books sort karo; pehla alag page faisla karta hai, aur barabar books apne number ke order me rehti hain.**

```text
Input     Output
4 4       3 0 4 2 1
2 1 2 1
0 2 3
0 4 2
1 1 1
2 4 1
```

Book 3 ka pehla page 1 hai, to wo pehle aati hai. Books 0 aur 4 ke pages barabar hain. Phir 2122 aur 2321 aate hain.

## Samasya samjho

- Copy kisi bhi purani book se ban sakti hai, isliye books ek tree banati hain, chain nahi.
- Alag alag pages likhe gaye hon, phir bhi do books barabar ho sakti hain.
- Saari books me milakar 1.2 · 10^9 tak pages hain.

> **Note:** Hume book ke pages ki list kabhi nahi chahiye. Bas doosri books ke beech uski jagah chahiye.

## Hal tak pahuncho

### Example 1: do pages

Books 21, 11, 12, 21 lo. Akele pages ke ranks wahi numbers hain. Pairs (2,1), (1,1), (1,2), (2,1) hain. Bina repeat sorted order (1,1), (1,2), (2,1) hai, to ranks 2, 0, 1, 2 hain. Order hai book 1, 2, 0, 3.

**Kyun ye example?** Barabar books 0 aur 3 ko ek hi rank 2 milta hai, aur tabhi book number faisla karta hai.

### Brute force

Har book poori likho aur sort karo. Isme `n · q` numbers memory me chahiye, ek billion se zyada.

### Optimal

Books ko persistent segment tree me rakho: copy har size ka ek naya block banati hai aur baaki share karti hai. Phir ek size ke saare blocks ko rank karo, chhote se bade size tak. Block ek pair hai (left half ka rank, right half ka rank). In pairs ko sort karo aur barabar pairs ko ek hi rank do. Ab do ranks compare karna do blocks ko page by page compare karne jaisa hi hai. Sabse upar har book ek block hai. Karib 16 sizes hain, har ek me zyada se zyada `q` naye blocks.

## Code likho

Input padho, `shelfOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shelf-of-corrected-logbooks-run]]

Time complexity O(n log n + q log n log q) hai aur extra space O(n + q log n) hai.

Aam galti: do barabar blocks ko alag nodes hone ki wajah se alag ranks de dena. Tab unke baad ke pages kabhi nahi ginte.

**Bahut saare versions compare karne hon, to unke blocks ko chhote se bade tak rank karo.**
