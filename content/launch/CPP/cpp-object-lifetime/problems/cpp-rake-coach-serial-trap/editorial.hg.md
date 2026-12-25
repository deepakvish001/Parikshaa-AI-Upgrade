## Samasya

**Kaunsi class har object ko number deti hai, zinda objects ginti hai aur chain ho sakti hai?**

```text
Input      Output
2          +#1 72
2 72 3 5   #1=80
6          -#1
           gone
           1 0
           1 0
```

`Coach(72)` serial 1 wala temporary hai. `add(3)` aur `add(5)` dono usi ko badalte hain, isliye `show` 80 print karta hai. Statement khatam hote hi wo marta hai, phir `gone` print hota hai.

## Samasya samjho

- Har janam, seedha ho ya copy, ek serial kharch karta hai.
- `made` kabhi nahi ghatta; `alive` ghatta hai.

> **Note:** temporary poori statement ke ant tak zinda rehta hai, isliye chain safe hai.

## Hal tak pahuncho

### Example 1: ek clone aur ek removal

6 seats ka coach yard mein rakho: `+#1 6`. Coach 1 ko clone karo: `*#2<#1`, do zinda. Last wala hatao: `-#2`. Ab poocho to `2 1` milta hai: do serials kharch, ek coach zinda. Naya coach serial 3 lega, 2 nahi.

**Kyun ye example?** isse dikhta hai ki ek counter dono kaam kyun nahi kar sakta.

### Brute force

Har zinda serial ko `set` mein daalo aur har sawaal par set ko chalkar gino. Jawab sahi aate hain, par yard mein pachees hazaar coaches aur utne hi sawaal hon to ye tree par karodon kadam hain.

### Optimal

Do static integers rakho. Pehla sirf badhta hai aur serial deta hai. Doosra dono constructors mein upar aur destructor mein neeche jaata hai. `add` `return *this;` ke saath `Coach&` deta hai, to chain ki agli call usi object par chalti hai. Copy constructor likhna zaroori hai, kyunki built-in wala serial bhi copy kar deta.

## Code likho

Ek `Coach` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n) hai.

Aam galti: `add` se `Coach` return karna. Tab pehli call ek copy wapas deti hai, naye serial aur extra lines ke saath, aur asli coach ko doosra jod kabhi nahi milta.

**Chain ke liye reference return karo, aur yaad rakho ki copy ek naya object hai jiska apna number hai.**
