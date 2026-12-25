## Samasya

**Permits khulte aur band hote hue, bina cover wale spans ka sabse lamba run batao.**

```text
Input   Output
8 8     3
1 2 3   2
1 5 5   2
3 1 8   2
1 3 6
3 1 8
2 2 3
3 1 8
3 1 3
```

Permits (2, 3) aur (5, 5) ke saath free spans 1, 4, 6, 7, 8 hain aur best run 3. (3, 6) judne par 1, 7, 8 bachte hain. (2, 3) band hone par 1, 2, 7, 8.

## Samasya samjho

- Permits ek ke upar ek hote hain: span ki ginti matter karti hai, sirf haan ya na nahi.
- Sawaal sirf apni range ke andar dekhta hai.
- Band hone wala permit pehle usi kinaron ke saath khula tha.

> **Note:** Range ke kinare se kata run sirf andar wale hisse jitna gina jaata hai.

## Hal tak pahuncho

### Example 1: chhah spans

6 spans par (2, 4) aur (4, 5) kholo. Gintiyan 0 1 1 2 1 0 hain, dono kinaron par run 1. (2, 4) band karo: 0 0 0 1 1 0, aur 1 se 3 ka run 3.

**Kyun ye example?** Isse dikhta hai ki do permits wala span ek band hone par bhi cover rehta hai.

### Brute force

Span by span gintiyan badlo aur ranges scan karo, karib 3 billion steps.

### Optimal

Ginti kabhi negative nahi, to free spans wahi hain jinki ginti 0 hai, jo block ka minimum hai. Node minimum aur us minimum wale spans ke runs rakhta hai. Lazy add sirf minimum badalta hai. Do bachche milte waqt bade minimum wala bachcha koi run nahi deta, aur beech ka run left suffix plus right prefix hai.

## Code likho

Input padho, `freeStretch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-span-run-without-permi-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: free ya blocked ka flag rakhna. Wo yaad nahi rakh sakta ki kitne permits khule hain.

**Jab ginti zero se neeche nahi ja sakti, to "zero" bas "minimum ke barabar" hai.**
