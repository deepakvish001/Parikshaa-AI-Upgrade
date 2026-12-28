## Samasya

**Brands ko do groups mein baanto taaki repair cost ka variance sabse zyada gire.**

```text
Input                     Output
2                         32088.888889 1 1
6 3                       0.000000 0
0 1 2 0 1 2
500 100 480 520 140 500
3 2
1 1 1
70 90 80
```

Brands 0 aur 2 ki cost 500 ke aas paas hai aur brand 1 ki 120 ke, isliye brand 1 ko akela rakhne se dono counter lagbhag ek jaise ho jaate hain, aur fall 32088.888889 hai.

## Samasya samjho

- Brand kabhi do hisson mein nahi kat ta: uske saare repairs ek hi counter par jaate hain.
- Sirf list wale brands ginte hain; jo number use nahi hua wo chhod diya jaata hai.
- Sasta counter wo hai jiski mean cost chhoti hai.

> **Note:** Fall barabar hai $\frac{n_A n_B}{n^2}$ guna dono mean costs ke farq ka square. Isliye achhe bantware mein means door hote hain aur dono taraf kaafi repairs hote hain.

## Hal tak pahuncho

### Example 1: teen brands

Means 10, 20 aur 60, repairs 4, 4 aur 2. Pehle ke baad cut: 4 aur 6, means 10 aur 33.3, fall 0.24 · 544.4 = 130.7. Doosre ke baad cut: 8 aur 2, means 15 aur 60, fall 0.16 · 2025 = 324. Doosra cut jeetta hai.

**Kyun ye example?** Isse dikhta hai ki door wala brand kam repairs hone par bhi jeet sakta hai.

### Brute force

Brands ka har set try karna matlab $2^{k-1}$ bantware. 20 brands par ye 500,000 se zyada hain, aur 20,000 brands par kabhi khatam nahi honge.

### Optimal

Agar mehenga brand saste counter mein hai aur usse sasta brand mehenge ke saath, to unmein se ek ko hatane se fall kabhi chhota nahi hota. Isliye sabse achha bantwara mean cost ke kram ka ek cut hai. `np.bincount` se har brand ki ginti aur jod nikalo, mean se sort karo, running sums lo aur saare cuts ka fall ek line mein nikalo. Sabse bade ke `1e-9` ke andar wala pehla cut sabse kam brands wala hai.

## Code likho

Input padho, `split_brands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k log k) hai aur extra space O(n + k) hai.

Aam galti: Brand number se cut karna. Number sirf naam hai; brand 7 brand 2 se zyada nahi hai.

**Har brand ko uska mean do, sort karo, aur set ka sawaal line par ek cut ban jaata hai.**
