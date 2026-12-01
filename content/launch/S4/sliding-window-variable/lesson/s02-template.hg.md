Har variable window ka dhaancha ek jaisa hai:

```text
l = 0
for r = 0 to n - 1:
    add a[r] to the window          (grow)
    while the window is bad:        (shrink)
        remove a[l] from the window
        l = l + 1
    use the window a[l .. r]        (answer)
```

Har problem me tumhe 3 hisse bharne hain.

1. **State.** Window ke baare me kya rakhoge? Ek sum, bure items ki ginti, ya letters ke liye count table. Jab 1 item aaye ya jaaye, to ye O(1) me update hona chahiye.
2. **Rule.** Window kab buri hai? "sum > S", "kisi letter ka count > 1", "k se zyada AC coaches".
3. **Answer.** Achhi window ka kya karoge? `max(best, r - l + 1)` lo, ya ginti me `r - l + 1` jodo.

Window ki lambai `r - l + 1` hai. Jab `l = r + 1` ho, to window khaali hai. Ye tab hota hai jab 1 item akela hi rule tod de, jaise limit se bhaari ek crate.

`l` ko kabhi peeche na le jaana safe kyun hai? Jab `l` kisi start `i` ke aage nikalta hai, tab window `a[i .. r]` buri thi. Baad ki har window `a[i .. r']`, jahan r' > r, use apne andar rakhti hai. Monotone rule ke saath wo bhi buri hai. To start `i` phir kabhi jeet nahi sakta.

> **Note:** Rule ko `while` me rakho, `if` me nahi. Ek naya item kai purane items ko bahar nikaal sakta hai.
