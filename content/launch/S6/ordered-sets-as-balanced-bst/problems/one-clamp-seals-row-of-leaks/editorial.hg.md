## Samasya

**Har clamp ke liye x se pehla khula leak dhoondho aur usse w ke andar wale saare leaks hatao.**

```text
Input          Output
9              14 2
leak 10        10 1
leak 14        12 2
leak 30        -1 0
leak 15
clamp 12 5
clamp 0 4
leak 12
clamp 11 100
clamp 0 50
```

Khule leaks 10, 14, 15 aur 30 hain. `clamp 12 5`, 10 ko chhodta hai, 14 se shuru hota hai aur 19 tak dhakta hai, to 14 aur 15 hat jaate hain.

## Samasya samjho

- Clamp leak `p` se shuru hota hai, `x` se nahi.
- Dhake hue hisse ke dono sire gine jaate hain.
- Band hua point dobara report ho sakta hai aur tab wo naya leak hai.

> **Note:** `p + w` 2 * 10^9 tak jaa sakta hai, to zaroorat par bade type me compare karo.

## Hal tak pahuncho

### Example 1: paanch leaks par teen clamps

Leaks 2, 5, 6, 11, 20. `clamp 3 4`, 5 se shuru hokar 9 tak jaata hai: 5 aur 6 band. Dobara `clamp 3 4`, 11 se shuru hota hai aur sirf wahi band karta hai. `clamp 12 9`, 20 se shuru hokar ek band karta hai.

**Kyun ye example?** Ek hi order alag jagah deta hai kyunki pehle wale leaks ja chuke hain.

### Brute force

Leaks ko saadi list me rakho aur har clamp ke liye poori list do baar scan karo. Hazaron khule leaks me ye billions of steps hai.

### Optimal

Ordered set me dhake jaane wale leaks ek ke baad ek hote hain. `x` ka lower bound lo; wahi key `p` hai. Phir jab tak key `p + w` tak hai, erase karke agli par jao. Ek clamp kai leaks hata sakta hai, par har leak ek baar judta aur ek baar hatta hai, to saare clamps milkar O(q log q) lete hain. Python me sorted list poora slice ek saath hata deti hai.

## Code likho

Input padho, `fixLeaks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-clamp-seals-row-of-leaks-run]]

Time complexity O(q log q) in all hai aur extra space O(q) hai.

Aam galti: iterator se erase karke wahi iterator dobara use karna. C++ me `erase` ka lautaya iterator lo.

**Jo loop sirf pehle daali cheezein hatata hai, wo kul milakar sasta hai.**
