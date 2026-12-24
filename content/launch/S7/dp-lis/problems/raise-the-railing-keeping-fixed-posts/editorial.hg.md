## Samasya

**Kam se kam posts dobara kaato taaki har post pichhle se kam se kam `g` uncha ho, fixed posts ko chhue bina.**

```text
Input           Output
6 2             2
3 5 4 9 20 13
0 1 0 0 0 1
```

Heights se `i·g` ghatane par dikhta hai ki kaunse posts aapas me milte hain. Fixed posts 2 aur 6 milte hain, posts 1 aur 4 unke saath fit hain, aur posts 3 aur 5 nahi.

## Samasya samjho

- `f[i] = 1` wale posts apni height rakhte hain.
- Nayi height koi bhi poora number ho sakti hai.
- Jawab kaate hue posts ki ginti hai.

> **Note:** Koi fixed post na ho to jawab kabhi -1 nahi.

## Hal tak pahuncho

### Example 1: ek fixed post jo best chain kaat deta hai

g = 1, heights 1, 2, 3, 9, 5 aur post 4 fixed lo. Position (0 se) ghatane par 1, 1, 1, 6, 1 milte hain. Pehle teen rehte hain. Post 5 fixed value 6 se neeche hai, to kaatna padega: jawab 1.

**Kyun ye example?** Fixed post na hota to best plan post 4 ko kaat-ta.

### Brute force

Fixed posts wale har kept set ko try karo. Har free post par ye dugna hota hai.

### Optimal

Do rakhe posts tab milte hain jab `a[j] - a[i]` kam se kam `(j - i)·g` ho, yaani `b[i] ≤ b[j]`. To `b` ka sabse bada non-decreasing set rakho jisme har fixed value ho. Fixed values neeche jaayein to namumkin. Unke beech har segment alag hai: sirf do hadd ke andar ki values lo aur unki sabse lambi chain nikaalo.

## Code likho

Input padho, `fewestRecuts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:raise-the-railing-keeping-fixe-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: pehle sabse lambi chain nikaal kar umeed karna ki fixed posts usme honge.

**Zabardasti wale items problem ko alag alag hadd wale tukdon me baant dete hain.**
