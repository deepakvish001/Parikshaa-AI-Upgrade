## Samasya

**Blocks ki arrangements ke saare ordered pairs ki common shuruaat ki lambai jodo.**

```text
Input   Output
2       4
1 1
```

Ek A aur ek B se do messages bante hain. Sirf do same pairs me kuch common hai, 2-2 letters.

## Samasya samjho

- Message me har block lagta hai, to sab messages ki lambai `n` hai.
- Pair ordered hai, aur dono clerks same message bana sakti hain.
- Opening pehle farak par ruk jaata hai.

> **Note:** Messages itne zyada hain ki likhe nahi ja sakte.

## Hal tak pahuncho

### Example 1: ek prakar ke do blocks aur doosre ka ek

A, A, B lo. Messages AAB, ABA, BAA hain. Lambai 1 par same wale pairs A ke liye 2 × 2 aur B ke liye 1, yaani 5. Lambai 2 aur 3 par sirf same pairs milte hain, 3-3. Sum 11 hai.

**Kyun ye example?** Alag prefixes ke endings alag hain, isliye squares matter karte hain.

### Brute force

Messages likho aur milao. 3000 alag blocks ho to 3000! messages hain.

### Optimal

Pair ka opening un lambaiyon L ki ginti hai jin tak dono same hain. To har L ke liye L jagah same wale pairs jodo. Maano shared shuruaat prakar i ke d[i] blocks leti hai. Use L!/Π d[i]! tareekon se likh sakte hain. Phir har clerk (n-L)!/Π (c[i]-d[i])! tareekon se poora karti hai, to ye ginti square hoti hai. L aur n-L ke factorials bahar aa jaate hain. Jo bacha wo prakaron par product hai, to polynomials Σ_d x^d/(d!·(c[i]-d)!²) guna karo. Product ki degree n hai, aur sab merge karne me kul O(n²) lagta hai.

## Code likho

Input padho, `totalOpening` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shared-opening-of-all-messages-run]]

Time complexity O(n²) hai aur extra space O(n) hai.

Aam galti: endings ko ek hi baar ginna. Dono clerks apne aap poora karti hain, to endings ki ginti square hoti hai.

**Pairs ke sum ko lambaiyon ke sum me badlo, phir har letter prakar ek polynomial hai.**
