## Samasya

**Har sadak ke liye batao ki wo team zaroori ho to best total taakat kitni hai.**

```text
Input   Output
5       12 6 12 5
1 2 4
1 3 6
3 4 8
3 5 1
```

Sadak 1-2 fix karne se gaon 1 aur 2 use ho jaate hain. Bachi sadkon me 3-4 sabse acchi hai, to total 4 + 8 = 12.

## Samasya samjho

- Teams ka chunaav aisi sadkon ka set hai jinme koi gaon common nahi.
- Sadak `u-v` fix karne se dono gaon hat jaate hain, aur bachi branches ek doosre ko nahi chhooti.
- Har sadak ka sawaal alag hai.

> **Note:** Fix ki gayi sadak kamzor bhi ho sakti hai. Phir bhi jawab me wo honi hi chahiye.

## Hal tak pahuncho

### Example 1: chaar gaon ki ek line

Line 1-2-3-4 lo, taakat 3, 10, 3. Beech wali sadak fix karne par gaon 1 aur 4 akele reh jaate hain, to jawab 10. Sadak 1-2 fix karne par 3-4 bhi ban sakti hai, to jawab 6.

**Kyun ye example?** Fix ki gayi sadak total ko best se kaafi neeche le ja sakti hai, aur line ke sire alag tarah behave karte hain.

### Brute force

Sadak ke do gaon hatao aur tree DP dobara chalao. Ek sadak ke liye O(n), sab ke liye O(n^2), yahan karib 1.6 billion steps.

### Optimal

Branch ki best value ko `full` kaho, aur upar wala gaon unused rakh kar value ko `free`. `free` child `full` values ka sum hai, aur `full` = `free` plus sabse bada gain `w + free(child) - full(child)`, ya 0. Sadak `p-x` ka jawab `w + free(x)` plus `x` ke bina baaki tree me `p` ki value hai. Ye upar wali values root se neeche bhejo. `p` par child `x` chhodne ke liye do best child gains rakho, aur `p` ko uske apne parent se jodne ke gain se bhi compare karo.

## Code likho

Input padho, `bestWithRoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rescue-pairs-with-one-road-fix-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: us child ka gain bhi use kar lena jise abhi hataya hai.

**Har edge ka jawab chahiye to har branch dono taraf se pata honi chahiye.**
