## Samasya

**Text ki har shuruaat ke tokens ki ginti do, har ek ko alag encode kiye bina.**

```text
Input         Output
1             1 1 2 2 3 3
6 3 4
0 1 2 3 0 1
1 2
0 1
4 3
```

Teesra symbol token 5 ko phir khol deta hai, kyunki pair `1 2` ki rank kam hai; ginti 1 se 2 hoti hai, aur 4 ke 6 banne par wahi rehti hai.

## Samasya samjho

- Bana hua token tabhi pakka hai jab aage kuch type na ho.
- Faisla rank karti hai, lambai ya tokens ki ginti nahi.
- Vaade ki wajah se har spelling ek hi token ki hai.

> **Note:** Padosi hi kaafi kyun hain: us pehle jod ko socho jo do tokens ki border paar karta. Usse pehle har token apni hi spelling ke andar bana tha, isliye wahi jod sirf in do spellings ko saath likhne par bhi hota.

## Hal tak pahuncho

### Example 1: chhote text par do rules

Ranks: `b c` 0, `a b` 1. Text `a b c`. Jagah 1: `a`, ginti 1. Jagah 2: `ab` se text shuru hota hai, ginti 1. Jagah 3: `bc` yahan khatam hota hai aur shuruaat `a` ke baad aata hai; saath mein ye `a`, `bc` mein encode hote hain, isliye ginti 1 + 1 = 2. `ab` ke baad `c` fail hai: `abc` se `ab`, `c` nahi milta.

**Kyun ye example?** Dono candidates letters se match karte hain, sirf pair ki jaanch unhe alag karti hai.

### Brute force

30,000 shuruaaton ko, har ek 30,000 symbols tak, encode karna kam se kam 450 million symbol padhna hai, upar se rules ki ginti guna.

### Optimal

Aakhri token hata do to baaki ab bhi sahi encoded hai, kyunki uske saare padosi ab bhi raazi hain. Isliye left se right chalo aur har shuruaat ka aakhri token aur ginti rakho. Jagah `i` par har wo token aazmao jiski spelling wahan khatam hoti hai, zyada se zyada 16. Usko lo jo apni shuruaat par rakhe aakhri token ke saath khada ho sake; aisa theek ek hota hai. Pairs dohraate hain, isliye har jaanch yaad rakho.

## Code likho

Input padho, `meter_readings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * L + P * L^2), L the longest spelling, P the different token pairs met hai aur extra space O(n + m + P) hai.

Aam galti: Sirf ye poochhna ki table mein in do tokens ka rule hai ya nahi. `ab` aur `c` ka rule nahi hai, phir bhi `b` aur `c` border paar jud jaate hain.

**Sabse naya token ek padosi par tika hai, poore text par nahi.**
