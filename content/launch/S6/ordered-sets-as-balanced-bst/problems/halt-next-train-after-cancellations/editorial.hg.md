## Samasya

**Har yatri ke liye agli listed train batao, aur aaj na bachi ho to kal ki pehli.**

```text
Input        Output
8            900
add 400      900
add 900      400
ask 500      -1
ask 900
cancel 900
ask 500
cancel 400
ask 10
```

400 aur 900 listed hain to 500 wala yatri 900 ka wait karta hai. 900 cancel hone ke baad aaj 500 ke baad koi train nahi, to jawab 400 hai. Kuch bhi listed na ho to jawab -1.

## Samasya samjho

- Sawaalon ke beech list badalti hai, isliye ek baar sort karke chhod nahi sakte.
- `t` ke barabar time bhi gina jaata hai.
- Listed time dobara add karna ya gayab time cancel karna kuch nahi badalta.

> **Note:** Sirf times ka kram matter karta hai, unke judne ka kram nahi.

## Hal tak pahuncho

### Example 1: shaam ki ek chhoti list

300, 100 aur 700 add karo. Set me kram 100, 300, 700 hai. 301 wale yatri ko 700 milta hai. 701 wala end ke paar nikalta hai, to use 100 milta hai. 100 cancel karke 701 phir poochho: ab jawab 300 hai.

**Kyun ye example?** Isme list ke andar ki search, kal par jaana, aur cancel ka agle jawab par asar, teeno dikhte hain.

### Brute force

Saare times ek saadi collection me rakho aur har ask par har time dekhkar `t` se chhota na hone wala sabse chhota dhoondho. 100000 requests aur 86400 tak times me ye billions of steps hai.

### Optimal

Ordered set judne-hatne par bhi times sorted rakhta hai. Pehla element `>= t` maango: C++ me `lower_bound`, Java me `ceiling`. Wo na mile to sabse chhota element kal ki pehli train hai. Har request O(log n) ki hai. Python me ordered set nahi hota, to yahan sorted list aur binary search wahi kaam karte hain.

## Code likho

Input padho, `nextTrains` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:halt-next-train-after-cancella-run]]

Time complexity O(q log q) with a balanced tree hai aur extra space O(q) hai.

Aam galti: ye case bhoolna jab search ko kuch nahi milta, aur set ke end ke aage padhna.

**`t` par ya uske baad ki agli value dhoondhna ordered set ka hi kaam hai.**
