**Kadam 3** hai code likhna. Pseudocode se shuru karo: saade shabdon me chhoti lines, jinme syntax se ladna nahi padta.

```
read n and the array a
even = 0, odd = 0
for each x in a:
    if x is even: even += 1
    else: odd += 1
print even * (even - 1) / 2 + odd * (odd - 1) / 2
```

Agar pseudocode sahi hai, to asli code bas uska anuvaad hai. Use saaf rakho:

- **Har idea ke liye 1 helper function.** `countBrute` aur `countFast` har ek 1 kaam karta hai; `main` sirf padhta aur chhapta hai.
- **Saaf naam.** `even` aur `odd` batate hain ki unme kya hai; `c1` aur `c2` nahi.
- **Brute force ko file me rakho.** Kadam 4 ko iski zaroorat hai.
- **Types limits se chuno.** Count 2^31 paar kar sakta hai, to C++ me `long long` aur Java me `long` lo.
- **Parity `x % 2 == 0` se jaancho.** Ye negative numbers ke liye bhi sahi hai.

Program dono functions `3 8 5 2 7 4` par chalata hai. 3 numbers even hain aur 3 odd, to har group 3 pairs deta hai, aur jawab 6 hai.
