## Samasya

**Jab function ko sirf address dikhte hain, to wo do numbers kaise swap kare?**

```text
Input         Output
4 2           33 44 11 22
11 22 33 44
1 3
2 4
```

Line 11 22 33 44 hai. Stall 1 aur 3 swap karne par 33 22 11 44, aur stall 2 aur 4 swap karne par 33 44 11 22.

## Samasya samjho

- `&stall[i]` array ke ek element ka address hai.
- Function `*a` aur `*b` se elements ko hi badalta hai.
- `a` aur `b` mein ek hi address bhi ho sakta hai.

> **Note:** stall ko khud se swap karne par uska tag waisa hi rehna chahiye.

## Hal tak pahuncho

### Example 1: ek stall do baar

Maan lo dono pointers ek cell par hain jisme 6 hai. `keep` 6 banta hai. `*a = *b` 6 par 6 likhta hai. `*b = keep` phir 6 likhta hai. Cell mein ab bhi 6 hai. Do alag cells mein 3 aur 8 hon to `keep` 3 hai, pehla cell 8 aur doosra 3 ho jaata hai.

**Kyun ye example?** wahi teen lines ek cell aur do cells dono par sahi chalti hain.

### Brute force

`swap(int x, int y)` wala function sirf apni copies swap karta hai, to line kabhi nahi badalti. `main` ke andar swap karna chal jaata, par kaam to function likhna hai.

### Optimal

Teen steps: `*a` ko `keep` mein rakho, `*b` ko `*a` mein copy karo, `keep` ko `*b` mein copy karo. Saved value ke bina doosra assignment wahi number padhta jo abhi likha gaya. Har hukm constant time leta hai, to poora program `n + q` steps leta hai. `^` ya plus-minus wale tricks teesra variable bachate hain, par jab dono pointers ek cell par hon to toot jaate hain, aur plus-minus overflow bhi kar sakta hai.

## Code likho

Input padho, `exchange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: `*a = *b; *b = *a;` likhna, jisse dono stalls mein ek hi number reh jaata hai.

**Pehle ek value bachao, phir swap use kabhi nahi khoyega.**
