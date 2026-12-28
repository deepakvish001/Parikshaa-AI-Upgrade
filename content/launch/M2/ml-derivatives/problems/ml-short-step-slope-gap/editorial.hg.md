## Samasya

**Alag alag size ke steps se cubic curve ka slope andaaza karo aur batao ki har guess exact slope se kitna door hai.**

```text
Input               Output
2                   7.000000 6.500000 6.100000
0 1 0 0 3.0 3       1.000000 0.500000 0.100000
1.000 0.500 0.100   4.000000
1 0 0 0 0.0 1       4.000000
2.000
```

x ke square ke liye 3 par steps 1, 0.5 aur 0.1 se 7, 6.5 aur 6.1 milte hain. Exact slope 6 hai, isliye gaps 1, 0.5 aur 0.1 hain.

## Samasya samjho

- Step hamesha aage jaata hai, `x + h` par.
- Exact slope poore case ke liye ek hi number hai; step use nahi badalta.
- Gap apna sign rakhta hai: guess minus exact.

> **Note:** Pehle sample mein gap step ke barabar hai. $x^2$ ke liye hamesha aisa hi hota hai: guess $2x + h$ hai aur exact slope $2x$.

## Hal tak pahuncho

### Example 1: neeche ki taraf mudta curve

$f(x) = -2x^2 + 5x$ ko x = 1 par lo. Exact slope -4 + 5 = 1 hai. h = 1 par heights 3 aur 2 hain, isliye guess -1 aur gap -2. h = 0.5 par 1.5 ki height 3 hai, isliye guess 0 aur gap -1. Step aadha kiya to gap bhi aadha hua.

**Kyun ye example?** Isme gap 0 se neeche hai, aur dikhta hai ki chhota step behtar guess deta hai.

### Brute force

Har step ke liye dono heights aur exact slope dobara nikaalo. Ek step mein kuch hi multiplications hain, isliye 20,000 steps bhi jaldi ho jaate hain.

### Optimal

Step badalne par sirf `x + h` badalta hai. NumPy mein poora array `x + steps` curve mein daal kar saari heights ek saath mil jaati hain. `x` wali ek height ghatao, `steps` se divide karo, aur har guess taiyaar. Exact slope ek baar nikaalo aur poori row mein se ghata do.

## Code likho

Input padho, `step_slopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) hai aur extra space O(m) hai.

Aam galti: Exact slope minus guess likh dena, ya sign hata dena. Sign batata hai ki guess kis taraf chooka.

**Ek step aage ka guess tab achha hota hai jab step chhota ho, aur step ke saath gap bhi ghatta hai.**
