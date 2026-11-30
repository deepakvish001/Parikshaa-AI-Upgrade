Jab nateeje ko type se zyada bits chahiye, to extra bits kho jaate hain. Java me ye tay hai: value **ghoom jaati hai**, jaise gaadi ka odometer 99999 se wapas 00000. Jaise Java me:

```text
int x = 50000, y = 50000;
x * y          →  -1794967296   (not 2500000000)
2147483647 + 1 →  -2147483648
```

C++ me signed `int` ka overflow **undefined behaviour** hai: bhasha koi vaada nahi karti. Aksar wahi ghooma hua value dikhta hai, par compiler kuch bhi kar sakta hai, aur optimisation ke saath kabhi aur bhi ajeeb nateeje deta hai. **Kabhi aisa C++ code mat likho jo overflow par tika ho.**

Overflow bug ke nishaan:

- Negative jawab jahan sirf positive ho sakte hain.
- Samples pass, bada hidden test fail.
- Chhote inputs par jawab sahi, bade par galat.
