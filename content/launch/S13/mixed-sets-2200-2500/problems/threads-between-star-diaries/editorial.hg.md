## Samasya

**`n - 1` dhaage chunne ke wo tareeke gino jo saari diaries ko saath rakhte hain.**

```text
Input   Output
5 2     9
1 0
1 0
1 1
0 1
0 1
```

Sitara 1 diaries 1, 2 aur 3 ko jod sakta hai, aur sitara 2 diaries 3, 4 aur 5 ko. Teen diaries ke har group ko apne teen me se do dhaage chahiye, yaani 3 tareeke, to 3 · 3 = 9.

## Samasya samjho

- Diaries `i` aur `j` ko `x_i1·x_j1 + ... + x_iK·x_jK` alag dhaage jod sakte hain.
- `n - 1` dhaage jo `n` diaries ko saath rakhte hain unme koi ring nahi hoti, isliye hum dohrai hui lines wale spanning trees ginte hain.
- Khaali diary jawab ko 0 bana deti hai, siwaay jab wo akeli ho.

> **Note:** Ek hi diary ke andar dhaage hote hi nahi, aur unse koi madad bhi nahi milti.

## Hal tak pahuncho

### Example 1: ek sitara

Teen diaries lo jinme ek hi sitare ke 1, 2 aur 3 pages hain. Unke beech 2, 3 aur 6 dhaage hain. Tree teen pairs me se do leta hai: 2·3 + 2·6 + 3·6 = 36 tareeke.

**Kyun ye example?** Ye itna chhota hai ki haath se check ho jaaye.

### Brute force

Matrix-tree theorem 40000 rows wala determinant deta hai. Usme 1.6 billion entries chahiye aur usse bahut zyada steps.

### Optimal

`X` pages ki table ho aur `S` uski rows ka sum. Theorem ka matrix `D - X·X^T` hai jisme `D_i = x_i · S`; diary `i` ke apne pages cancel ho jaate hain. Aakhri row aur column hatao. Aise matrix ke liye `det(D - X·X^T) = det(D) · det(I - X^T·D^(-1)·X)` hota hai, aur doosre determinant me sirf `K` rows hain. Isliye saare `D_i` guna karo, `x_i · x_i^T / D_i` ko ek chhoti table me jodo, aur prime ke modulo elimination se uska determinant lo. Har `D_i` prime se chhota hai, isliye uska inverse hota hai jab tak wo 0 na ho, aur tab diary khaali hai.

## Code likho

Input padho, `bindings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:threads-between-star-diaries-run]]

Time complexity O(n·K^2 + K^3) hai aur extra space O(n·K) hai.

Aam galti: aakhri diary ko `S` se bhi hata dena. Uske dhaage `D_i` me phir bhi gine jaate hain.

**Low-rank hisse wala bada determinant ek chhote determinant me simat jaata hai.**
