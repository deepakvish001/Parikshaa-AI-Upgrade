Ab sawaal ko ulta karo. Tumhe `m` updates milte hain: "`l` se `r` tak har element me `x` jodo". Final array sirf ant me chahiye. Har update par loop O(n·m) tak leta hai.

**Trick.** Ek **difference array** `d` rakho, shuru me sab 0. Har update ke liye:

- `d[l] += x`: `l` se aage har element ko `x` zyada milta hai.
- `d[r+1] -= x`: `r+1` se aage wo `x` wapas le lo.

Ye 2 badlaav hain, O(1) me. Ant me `d` ka prefix sum lo. Position `i` par chalta jod theek wahi hai jo element `i` me joda gaya.

Ye kyun chalta hai? Prefix sum aur difference ek doosre ko undo karte hain. Agar `d[i] = a[i] - a[i-1]`, to `d[1] + ... + d[i]` wapas `a[i]` deta hai. `a[l..r]` me `x` jodne se sirf 2 differences badalte hain: `l` me chadhne wali seedhi aur `r` ke baad utarne wali.

8 stops wala ek bus route lo. 4 groups safar karte hain:

| group | stops | log |
|---|---|---|
| 1 | 2 se 6 | 15 |
| 2 | 1 se 3 | 8 |
| 3 | 4 se 8 | 20 |
| 4 | 3 se 3 | 5 |

4 updates aur prefix sum ke baad:

| i | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| d[i] | 8 | 15 | 5 | 7 | 0 | 0 | -15 | 0 | -20 |
| bus me | 8 | 23 | 28 | 35 | 35 | 35 | 20 | 20 | - |

`d[4] = 7` dekho. Stop 4 par 20 log chadhte hain, aur stop 3 ke baad 8 + 5 = 13 log utre: 20 - 13 = 7. Saath hi, `d` me stop 8 tak jaane wale group ke liye cell 9 hai. Isliye 1-based code me `d` ko size `n + 2` chahiye.

Kul O(n + m) hai, par sirf tab jab saare updates reads se pehle aayein.

**Hal kiya udaharan 2** bus route chalata hai, aur uske saath aam bug `d[r] -= x`. Bug har group ko 1 stop pehle utaar deta hai: stop 3 par wo 28 ki jagah 15 log dikhata hai.
