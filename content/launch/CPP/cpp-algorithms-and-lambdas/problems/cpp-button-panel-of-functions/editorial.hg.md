## Samasya

**Ek table mein kai alag actions, kuch apni memory wale, kaise rakhein aur safely copy karein?**

```text
Input      Output
2 7 5      9
add 1 4    10
press 1    12
count 2    14
press 2    final 14
copy 2 1
press 1
press 2
```

Button 2 mein counter hai. Pehli press ke baad use ek yaad hai. Button 1 par copy usi memory se shuru hoti hai aur 2 jodti hai, aur button 2, jo isse nahi badla, bhi 2 jodta hai.

## Samasya samjho

- Button khali ho sakta hai, aur use dabane par program girna nahi chahiye.
- Copy counter ko abhi wali haalat mein leti hai, phir apne raaste jaati hai.
- `restore` har button wapas rakhta hai, khali wale bhi.

> **Note:** `v` kabhi save ka hissa nahi hota.

## Hal tak pahuncho

### Example 1: do counters alag ho jaate hain

Button 1 ko counter banao aur 0 se do baar dabao: value 1, phir 3 hoti hai. Use button 2 par copy karo. 2 ko ek baar dabao: wo 3 jodta hai, 6 banta hai. 1 ko ek baar dabao: wo bhi 3 jodta hai, 9 banta hai. Har counter apne aap chala.

**Kyun ye example?** shared counter doosri baar 4 jodta.

### Brute force

Copy ko nayi lambda bana sakte ho jo purane action ko call kare. Answers sahi aate hain, par idhar udhar copy karne se hazaaron calls gehri chains banti hain, aur har agli copy poori chain duplicate karti hai: lagbhag `q * q` kaam.

### Optimal

`std::function<long long(long long)>` us signature wala koi bhi callable rakh sakta hai: add aur multiply ke liye `x` capture karne wali lambda, negate ke liye function pointer, counting button ke liye `operator()` aur counter member wala struct. Khali function `false` test hota hai, to call se pehle check karo. Ek `std::function` ko doosre mein assign karne par andar ka object counter samet copy hota hai. Isliye `copyButton` ek assignment hai, aur `save` aur `restore` poora vector assign karte hain.

## Code likho

Ek `Panel` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: counter ko `static` ya global banana, jisse har counting button use share karta hai.

**`std::function` ek value hai: use copy karo to uski yaad bhi copy hoti hai.**
