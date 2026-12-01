"Sabse lamba achha stretch" ke liye window jitni chaudi reh sake, rehti hai. Wo sirf tab sikudti hai jab rule **toot** jaaye, aur sirf tab tak jab tak rule phir sahi na ho. `while` ke baad window achhi hai. Isliye answer shrink ke **baad** jaancho:

```text
for r = 0 to n - 1:
    add a[r]
    while the window is bad: remove a[l], l = l + 1
    best = max(best, r - l + 1)
```

Pooja Jaipur me chudiyon ka stand chalati hai. Har chudi ka ek rang-letter hai, aur wo ek line me tangi hain: `RGBRYOGGPRWBY`. Ek customer ko saath-saath ki chudiyon ka sabse lamba run chahiye jisme koi rang do baar na ho.

State har letter ka count hai. Rule tab tootta hai jab naye letter ka count 2 ho jaaye. Tab `l` tab tak aage badhta hai jab tak wo count phir 1 na ho. Repeat sirf naya letter hi ho sakta hai, kyunki uske aane se theek pehle window achhi thi.

**Worked example 1** ise 2 tareeke se hal karta hai: count array `int[128]` se, jiska index khud character hai, aur ek map se. Dono 6 chudiyan paate hain, 8 se 13 tak: `GPRWBY`. Line `MMMM` ke liye jawab 1 hai.

Chudi 8 dekho, line me 2nd G. Window `BRYOG` thi, chudiyan 3 se 7. G ka count 2 ho jaata hai, to `l` B, R, Y, O aur purane G ke aage nikal jaata hai. Ek `while` ne `l` ko 5 baar chalaaya. Ye theek hai: wo 5 chudiyan kabhi wapas nahi aatin.
